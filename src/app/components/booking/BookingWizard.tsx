import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { CustomerDetailsStep } from './steps/CustomerDetailsStep';
import { ServiceDetailsStep } from './steps/ServiceDetailsStep';
import { AddressStep } from './steps/AddressStep';
import { PhotosStep } from './steps/PhotosStep';
import { TimeSlotStep } from './steps/TimeSlotStep';
import { ConfirmationStep } from './steps/ConfirmationStep';
import { BookingStepper, BookingStep } from './BookingStepper';
import { validateEmail, validateUKPhone, validatePostcode, formatPostcode } from './utils/booking-utils';
import { usePublicServices } from './hooks/usePublicServices';
import type { SelectedServiceItem } from './types';
import type { TypographyTokens, SpacingTokens } from '../hero/types';

interface BookingWizardProps {
  websiteId: string;
  apiBaseUrl: string;
  bookingMode: 'instant' | 'request';
  serviceCategories: string[];
  showOtherService?: boolean;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  primaryColor: string;
  Button: any;
  onComplete?: () => void;
}

interface BookingFormData {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  service_category: string;
  service_description: string;
  selected_services: SelectedServiceItem[];
  address_line1: string;
  address_line2: string;
  postcode: string;
  city: string;
  attachments: string[];
  confirmed_date?: string;
  confirmed_start_time?: string;
  confirmed_end_time?: string;
  requested_slots?: Array<{ date: string; start_time: string; end_time: string }>;
}

const STORAGE_KEY_PREFIX = 'skipee_booking_draft_';
const TOTAL_STEPS = 6;

function getDraftKey(websiteId: string): string {
  return `${STORAGE_KEY_PREFIX}${websiteId}`;
}

const defaultFormData: BookingFormData = {
  customer_name: '',
  customer_email: '',
  customer_phone: '',
  service_category: '',
  service_description: '',
  selected_services: [],
  address_line1: '',
  address_line2: '',
  postcode: '',
  city: '',
  attachments: [],
};

interface BookingDraft {
  formData: BookingFormData;
  currentStep: number;
}

function isBookingDraftValid(draft: unknown): draft is BookingDraft {
  if (!draft || typeof draft !== 'object') return false;
  const d = draft as Record<string, unknown>;
  if (typeof d.currentStep !== 'number' || d.currentStep < 0 || d.currentStep >= TOTAL_STEPS) return false;
  if (!d.formData || typeof d.formData !== 'object') return false;
  const fd = d.formData as Record<string, unknown>;
  const required = ['customer_name', 'customer_email', 'customer_phone', 'address_line1', 'postcode', 'city'];
  for (const key of required) {
    if (typeof fd[key] !== 'string') return false;
  }
  if (!Array.isArray(fd.attachments)) return false;
  if (fd.selected_services !== undefined && !Array.isArray(fd.selected_services)) return false;
  return true;
}

function getInitialBookingState(websiteId: string): BookingDraft {
  if (!websiteId) return { formData: defaultFormData, currentStep: 0 };
  try {
    const raw = sessionStorage.getItem(getDraftKey(websiteId));
    if (!raw) return { formData: defaultFormData, currentStep: 0 };
    const parsed = JSON.parse(raw) as unknown;
    if (isBookingDraftValid(parsed)) {
      const fd = parsed.formData as Record<string, unknown>;
      return {
        formData: {
          ...defaultFormData,
          ...parsed.formData,
          attachments: Array.isArray(fd.attachments) ? fd.attachments as string[] : [],
          selected_services: Array.isArray(fd.selected_services) ? fd.selected_services as SelectedServiceItem[] : [],
        },
        currentStep: Math.floor(Number(parsed.currentStep)) % TOTAL_STEPS,
      };
    }
  } catch {
    // ignore corrupt or invalid data
  }
  return { formData: defaultFormData, currentStep: 0 };
}

export function BookingWizard({
  websiteId,
  apiBaseUrl,
  bookingMode,
  serviceCategories,
  showOtherService = true,
  typography,
  spacing,
  primaryColor,
  Button,
  onComplete,
}: BookingWizardProps) {
  const navigate = useNavigate();
  const { services: publicServices, loading: servicesLoading, error: servicesError } = usePublicServices(websiteId, apiBaseUrl);
  const initialBookingState = useMemo(() => getInitialBookingState(websiteId), [websiteId]);
  const [currentStep, setCurrentStep] = useState(initialBookingState.currentStep);
  const [loading, setLoading] = useState(false);
  const [uploadsInProgress, setUploadsInProgress] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bookingResult, setBookingResult] = useState<any>(null);
  const [showOutOfAreaModal, setShowOutOfAreaModal] = useState(false);
  const [checkingPostcodeArea, setCheckingPostcodeArea] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>(initialBookingState.formData);

  const DEBUG = process.env.NODE_ENV === 'development';

  const handleUploadStateChange = (hasPendingOrUploading: boolean) => {
    if (DEBUG) {
      console.log('[BookingWizard] onUploadStateChange:', { hasPendingOrUploading });
    }
    setUploadsInProgress(hasPendingOrUploading);
  };

  // High-signal logs for debugging the booking wizard flow
  useEffect(() => {
    if (!DEBUG) return;
    console.log('[BookingWizard] Step transition:', {
      currentStep,
      uploadsInProgress,
    });
  }, [DEBUG, currentStep, uploadsInProgress]);
  
  const handleComplete = () => {
    if (onComplete) {
      onComplete();
    } else {
      // Default behavior: navigate to home
      navigate('/');
    }
  };

  const totalSteps = TOTAL_STEPS; // Details, Service, Address, Photos, Time, Confirmation

  // Persist draft to sessionStorage when formData or currentStep changes (do not persist after success)
  useEffect(() => {
    if (!websiteId || bookingResult != null) return;
    try {
      sessionStorage.setItem(getDraftKey(websiteId), JSON.stringify({ formData, currentStep }));
    } catch {
      // ignore quota or other storage errors
    }
  }, [websiteId, formData, currentStep, bookingResult]);

  // Clear "wait for photos" error when uploads finish
  useEffect(() => {
    if (!uploadsInProgress && errors.submit === 'Please wait for photos to finish uploading.') {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.submit;
        return next;
      });
    }
  }, [uploadsInProgress, errors.submit]);

  const updateFormData = (field: string, value: any) => {
    if (DEBUG && field === 'attachments') {
      const urls = Array.isArray(value) ? value : [];
      console.log('[BookingWizard] Attachments updated:', {
        count: urls.length,
        urls: urls.slice(0, 5),
      });
    }
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user updates field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 0: // Customer Details
        if (!formData.customer_name.trim()) {
          newErrors.customer_name = 'Name is required';
        }
        if (!formData.customer_email.trim()) {
          newErrors.customer_email = 'Email is required';
        } else if (!validateEmail(formData.customer_email)) {
          newErrors.customer_email = 'Please enter a valid email address';
        }
        if (!formData.customer_phone.trim()) {
          newErrors.customer_phone = 'Phone number is required';
        } else if (!validateUKPhone(formData.customer_phone)) {
          newErrors.customer_phone = 'Please enter a valid UK phone number';
        }
        break;

      case 1: { // Service Details
        const hasStructured = Array.isArray(formData.selected_services) && formData.selected_services.length > 0;
        const hasQuantity = hasStructured && formData.selected_services.some(
          (s) => (s.base_quantity ?? 0) >= 1 || (s.add_ons?.some((a) => (a.quantity ?? 0) >= 1))
        );
        const hasDescription = typeof formData.service_description === 'string' && formData.service_description.trim().length > 0;
        if (!hasQuantity && !hasDescription) {
          newErrors.service_step = 'Please select at least one service with quantity, or add a description.';
        }
        break;
      }

      case 2: // Address
        if (!formData.postcode.trim()) {
          newErrors.postcode = 'Postcode is required';
        } else if (!validatePostcode(formData.postcode)) {
          newErrors.postcode = 'Please enter a valid UK postcode';
        }
        if (!formData.address_line1.trim()) {
          newErrors.address_line1 = 'Address is required';
        }
        if (!formData.city.trim()) {
          newErrors.city = 'City is required';
        }
        break;

      case 3: // Photos - optional, no validation
        break;

      case 4: // Time Slot
        if (bookingMode === 'instant') {
          if (!formData.confirmed_date || !formData.confirmed_start_time || !formData.confirmed_end_time) {
            newErrors.time_slot = 'Please select a time slot';
          }
        } else {
          if (!formData.requested_slots || formData.requested_slots.length === 0) {
            newErrors.time_slot = 'Please select at least one preferred time slot';
          }
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (DEBUG) {
      console.log('[BookingWizard] Next clicked:', {
        currentStep,
        uploadsInProgress,
        attachmentsCount: formData.attachments?.length ?? 0,
      });
    }
    if (!validateStep(currentStep)) {
      return;
    }
    // Address step: after validation, check postcode against standard area
    if (currentStep === 2) {
      setCheckingPostcodeArea(true);
      try {
        const formattedPostcode = formatPostcode(formData.postcode);
        const response = await fetch(`${apiBaseUrl}/api/bookings/check-postcode`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ websiteId, postcode: formattedPostcode }),
        });
        const json = await response.json().catch(() => ({}));
        const inStandardArea = response.ok && json.success && typeof json.data?.inStandardArea === 'boolean'
          ? json.data.inStandardArea
          : true; // fail-open: advance on error
        if (!inStandardArea) {
          setShowOutOfAreaModal(true);
          setCheckingPostcodeArea(false);
          return;
        }
      } catch {
        // fail-open: advance on network error
      }
      setCheckingPostcodeArea(false);
    }
    if (currentStep === totalSteps - 2) {
      // Last step before confirmation: submit booking directly (no payment step)
      if (uploadsInProgress) {
        setErrors((prev) => ({ ...prev, submit: 'Please wait for photos to finish uploading.' }));
          if (DEBUG) {
            console.log('[BookingWizard] Blocked submit due to uploads in progress');
          }
        return;
      }
      handleSubmit();
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) {
      return;
    }
    if (uploadsInProgress) {
      setErrors((prev) => ({ ...prev, submit: 'Please wait for photos to finish uploading.' }));
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const hasStructured = Array.isArray(formData.selected_services) && formData.selected_services.length > 0;
      let estimateTotal: number | undefined;
      if (hasStructured && publicServices.length > 0) {
        estimateTotal = 0;
        for (const sel of formData.selected_services) {
          const svc = publicServices.find((s) => s.id === sel.service_id);
          if (!svc) continue;
          estimateTotal += (svc.base_price ?? 0) * (sel.base_quantity ?? 1);
          for (const a of sel.add_ons ?? []) {
            const line = svc.line_items?.[a.line_item_index];
            if (line && typeof line.unit_price === 'number') {
              estimateTotal += line.unit_price * (a.quantity ?? 0);
            }
          }
        }
        estimateTotal = Math.round((estimateTotal ?? 0) * 100) / 100;
      }

      const serviceDescription =
        formData.service_description?.trim() ||
        (hasStructured
          ? formData.selected_services
              .map((s) => {
                const svc = publicServices.find((p) => p.id === s.service_id);
                const name = svc?.name ?? s.service_id;
                const q = s.base_quantity ?? 1;
                return q > 0 ? `${name} (×${q})` : name;
              })
              .filter(Boolean)
              .join(', ') || 'Selected services'
          : '');

      const bookingPayload: any = {
        website_id: websiteId,
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        service_description: serviceDescription,
        service_address: {
          line1: formData.address_line1,
          line2: formData.address_line2 || undefined,
          postcode: formData.postcode,
          city: formData.city,
          country: 'UK',
        },
        booking_mode: bookingMode,
      };

      if (formData.service_category) {
        bookingPayload.service_category = formData.service_category;
      }
      if (hasStructured) {
        bookingPayload.selected_services = formData.selected_services;
        if (typeof estimateTotal === 'number') bookingPayload.estimate_total = estimateTotal;
      }
      if (formData.attachments?.length) {
        bookingPayload.attachments = formData.attachments;
      }
      if (bookingMode === 'instant') {
        bookingPayload.confirmed_date = formData.confirmed_date;
        bookingPayload.confirmed_start_time = formData.confirmed_start_time;
        bookingPayload.confirmed_end_time = formData.confirmed_end_time;
      } else {
        bookingPayload.requested_slots = formData.requested_slots;
      }

      if (process.env.NODE_ENV === 'development') {
        console.log('[BookingWizard] Submitting booking:', bookingPayload);
      }

      const response = await fetch(`${apiBaseUrl}/api/bookings/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingPayload),
      });

      if (process.env.NODE_ENV === 'development') {
        console.log('[BookingWizard] Response status:', response.status, response.statusText);
      }
      
      const data = await response.json();
      if (process.env.NODE_ENV === 'development') {
        console.log('[BookingWizard] Response data:', data);
      }

      if (!response.ok || !data.success) {
        console.error('[BookingWizard] Booking failed:', { 
          responseOk: response.ok, 
          dataSuccess: data.success, 
          error: data.error,
          fullData: data 
        });
        throw new Error(data.error || 'Failed to create booking');
      }

      const { trackMarketingLead } = await import('@/app/utils/marketing-pixels');
      trackMarketingLead();

      if (process.env.NODE_ENV === 'development') {
        console.log('[BookingWizard] Booking created successfully:', data.data?.booking);
      }
      setBookingResult(data.data?.booking || {});
      setCurrentStep(totalSteps - 1); // Move to confirmation step (step 5)
      try {
        sessionStorage.removeItem(getDraftKey(websiteId));
      } catch {
        // ignore
      }
    } catch (error: any) {
      setErrors({ submit: error.message || 'Failed to create booking. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  // Generate steps for BookingStepper
  const getSteps = (): BookingStep[] => {
    return [
      { 
        id: 1, 
        label: 'Details', 
        status: currentStep === 0 ? 'active' : currentStep > 0 || bookingResult ? 'completed' : 'pending' 
      },
      { 
        id: 2, 
        label: 'Service', 
        status: currentStep === 1 ? 'active' : currentStep > 1 || bookingResult ? 'completed' : 'pending' 
      },
      { 
        id: 3, 
        label: 'Address', 
        status: currentStep === 2 ? 'active' : currentStep > 2 || bookingResult ? 'completed' : 'pending' 
      },
      { 
        id: 4, 
        label: 'Photos', 
        status: currentStep === 3 ? 'active' : currentStep > 3 || bookingResult ? 'completed' : 'pending' 
      },
      { 
        id: 5, 
        label: 'Time', 
        status: currentStep === 4 ? 'active' : currentStep > 4 || bookingResult ? 'completed' : 'pending' 
      },
      { 
        id: 6, 
        label: 'Confirm', 
        status: currentStep === 5 ? 'active' : bookingResult ? 'completed' : 'pending' 
      },
    ];
  };

  const buttonStyle: React.CSSProperties = {
    padding: `${spacing.md} ${spacing.lg}`,
    fontSize: typography.body.size,
    fontFamily: 'var(--font-family)',
    fontWeight: 600,
    border: 'none',
    borderRadius: 'var(--radius-md)',
    cursor: loading ? 'not-allowed' : 'pointer',
    opacity: loading ? 0.7 : 1,
  };

  const primaryButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    background: primaryColor,
    color: '#ffffff',
  };

  const secondaryButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    background: 'transparent',
    color: 'var(--text)',
    border: '1px solid var(--stroke)',
  };

  const footerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTop: '1px solid var(--stroke)',
  };

  return (
    <div style={{ width: '100%' }}>
      {/* Booking Stepper */}
      <div style={{ marginBottom: spacing.xl }}>
        <BookingStepper
          steps={getSteps()}
          currentStep={currentStep}
          typography={typography}
          spacing={spacing}
          primaryColor={primaryColor}
        />
      </div>

      {/* Step Content */}
      <div style={{ minHeight: '300px' }}>
        {currentStep === 0 && (
          <CustomerDetailsStep
            data={{
              customer_name: formData.customer_name,
              customer_email: formData.customer_email,
              customer_phone: formData.customer_phone,
            }}
            onChange={updateFormData}
            errors={errors}
            typography={typography}
            spacing={spacing}
            primaryColor={primaryColor}
            Button={Button}
          />
        )}

        {currentStep === 1 && (
          <>
            {servicesError && (
              <div style={{ padding: spacing.md, background: 'rgba(239,68,68,0.1)', borderRadius: 'var(--radius-md)', color: '#dc2626', marginBottom: spacing.md }}>
                {servicesError}
              </div>
            )}
            {servicesLoading && publicServices.length === 0 && (
              <p style={{ color: 'var(--textMuted)', marginBottom: spacing.md }}>Loading services...</p>
            )}
            <ServiceDetailsStep
              data={{
                selected_services: formData.selected_services ?? [],
                service_description: formData.service_description ?? '',
              }}
              onChange={updateFormData}
              errors={errors}
              services={publicServices}
              showOtherService={showOtherService}
              typography={typography}
              spacing={spacing}
              primaryColor={primaryColor}
              Button={Button}
            />
          </>
        )}

        {currentStep === 2 && (
          <AddressStep
            data={{
              address_line1: formData.address_line1,
              address_line2: formData.address_line2,
              postcode: formData.postcode,
              city: formData.city,
            }}
            onChange={updateFormData}
            errors={errors}
            typography={typography}
            spacing={spacing}
            primaryColor={primaryColor}
            Button={Button}
          />
        )}

        {currentStep === 3 && (
          <PhotosStep
            data={{ attachments: formData.attachments }}
            onChange={updateFormData}
            errors={errors}
            apiBaseUrl={apiBaseUrl}
            typography={typography}
            spacing={spacing}
            primaryColor={primaryColor}
            Button={Button}
            onUploadStateChange={handleUploadStateChange}
          />
        )}

        {currentStep === 4 && (
          <TimeSlotStep
            data={{
              confirmed_date: formData.confirmed_date,
              confirmed_start_time: formData.confirmed_start_time,
              confirmed_end_time: formData.confirmed_end_time,
              requested_slots: formData.requested_slots,
            }}
            onChange={updateFormData}
            errors={errors}
            bookingMode={bookingMode}
            websiteId={websiteId}
            apiBaseUrl={apiBaseUrl}
            typography={typography}
            spacing={spacing}
            primaryColor={primaryColor}
            Button={Button}
          />
        )}

        {currentStep === 5 && bookingResult && (
          <ConfirmationStep
            booking={{
              ...bookingResult,
              postcode: bookingResult.postcode ?? formData.postcode,
            }}
            bookingMode={bookingMode}
            websiteId={websiteId}
            apiBaseUrl={apiBaseUrl}
            customerEmail={formData.customer_email}
            serviceSummary={
              Array.isArray(formData.selected_services) && formData.selected_services.length > 0 && publicServices.length > 0
                ? formData.selected_services.map((sel) => {
                    const svc = publicServices.find((p) => p.id === sel.service_id);
                    const name = svc?.name ?? sel.service_id;
                    const addOnsParts: string[] = [];
                    if (svc?.line_items && sel.add_ons?.length) {
                      for (const a of sel.add_ons) {
                        if ((a.quantity ?? 0) <= 0) continue;
                        const line = svc.line_items[a.line_item_index];
                        if (line) addOnsParts.push(`${line.description} × ${a.quantity}`);
                      }
                    }
                    return {
                      name,
                      base_quantity: sel.base_quantity ?? 1,
                      addOnsSummary: addOnsParts.length > 0 ? addOnsParts.join(', ') : undefined,
                    };
                  })
                : undefined
            }
            estimateTotal={
              Array.isArray(formData.selected_services) && formData.selected_services.length > 0 && publicServices.length > 0
                ? (() => {
                    let total = 0;
                    for (const sel of formData.selected_services) {
                      const svc = publicServices.find((p) => p.id === sel.service_id);
                      if (!svc) continue;
                      total += (svc.base_price ?? 0) * (sel.base_quantity ?? 1);
                      for (const a of sel.add_ons ?? []) {
                        const line = svc.line_items?.[a.line_item_index];
                        if (line && typeof line.unit_price === 'number') total += line.unit_price * (a.quantity ?? 0);
                      }
                    }
                    return Math.round(total * 100) / 100;
                  })()
                : undefined
            }
            typography={typography}
            spacing={spacing}
            primaryColor={primaryColor}
            Button={Button}
          />
        )}
      </div>

      {/* Error Message */}
      {errors.submit && (
        <div style={{
          padding: spacing.md,
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: 'var(--radius-md)',
          color: '#dc2626',
          fontSize: typography.body.size,
          marginTop: spacing.md,
        }}>
          {errors.submit}
        </div>
      )}

      {/* Footer Buttons */}
      {currentStep < totalSteps - 1 && (
        <div style={footerStyle}>
          <Button
            variant="secondary"
            onClick={handleBack}
            disabled={currentStep === 0 || loading}
            style={secondaryButtonStyle}
          >
            Back
          </Button>
          <Button
            variant="primary"
            onClick={handleNext}
            disabled={loading || checkingPostcodeArea || (currentStep === totalSteps - 2 && uploadsInProgress)}
            style={primaryButtonStyle}
          >
            {loading ? 'Submitting...' : checkingPostcodeArea ? 'Checking...' : currentStep === totalSteps - 2 ? 'Confirm Booking' : 'Next'}
          </Button>
        </div>
      )}

      {currentStep === totalSteps - 1 && bookingResult && (
        <div style={footerStyle}>
          <Button
            variant="primary"
            onClick={handleComplete}
            style={{ ...primaryButtonStyle, width: '100%' }}
          >
            Return to Home
          </Button>
        </div>
      )}

      {/* Out-of-area modal (Address step) */}
      {showOutOfAreaModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.4)',
            padding: spacing.lg,
          }}
          onClick={() => setShowOutOfAreaModal(false)}
        >
          <div
            style={{
              background: 'var(--surface)',
              borderRadius: 'var(--radius-lg)',
              padding: spacing.xl,
              maxWidth: 400,
              width: '100%',
              boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <p
              style={{
                fontSize: typography.body.size,
                fontFamily: 'var(--font-family)',
                color: 'var(--text)',
                marginBottom: spacing.lg,
                lineHeight: 1.5,
              }}
            >
              This postcode is outside our standard area. An extra charge may apply.
            </p>
            <div style={{ display: 'flex', gap: spacing.md, justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setShowOutOfAreaModal(false)}
                style={{
                  padding: `${spacing.sm} ${spacing.md}`,
                  border: '1px solid var(--stroke)',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--surfaceAlt)',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-family)',
                  fontSize: typography.body.size,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowOutOfAreaModal(false);
                  setCurrentStep((prev) => prev + 1);
                }}
                style={{
                  padding: `${spacing.sm} ${spacing.md}`,
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  background: primaryColor,
                  color: '#fff',
                  fontFamily: 'var(--font-family)',
                  fontSize: typography.body.size,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
