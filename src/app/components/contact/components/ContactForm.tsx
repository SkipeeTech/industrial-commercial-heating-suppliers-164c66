import React, { useState } from 'react';
import type { EnquiryFormConfig } from '../types';
import type { TypographyTokens, SpacingTokens } from '../../hero/types';

interface ContactFormProps {
  enquiryFormConfig: EnquiryFormConfig;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  compact?: boolean;
  variant?: 'subtle' | 'professional' | 'bold';
  styleFamily?: string;
  darkMode?: boolean;
  websiteId?: string;
  apiBaseUrl?: string;
  /** Optional wrapper className for the submit button (e.g. "w-full max-w-[33%]") */
  submitButtonWrapperClassName?: string;
  /**
   * Optional extra classes on inputs/textarea/select (e.g. lg: text/padding shrink in narrow columns).
   * Use breakpoint prefixes so base/mobile styles stay unchanged.
   */
  fieldClassName?: string;
  /** Merged onto the <form> element (e.g. lg:min-w-0 for grid columns) */
  formClassName?: string;
  /** When true, plain text-like fields (name etc.) use md+ two-column grid like reference layouts */
  twoColumnTextFields?: boolean;
  /** Appended to submit button classes */
  submitButtonExtraClassName?: string;
}

export function ContactForm({
  enquiryFormConfig,
  typography,
  spacing,
  compact = false,
  variant = 'professional',
  styleFamily = 'clean-modern',
  darkMode = false,
  websiteId,
  apiBaseUrl = 'https://sites.skipee.co.uk',
  submitButtonWrapperClassName,
  fieldClassName,
  formClassName,
  twoColumnTextFields = false,
  submitButtonExtraClassName,
}: ContactFormProps) {
  // Initialize form values from config
  const createInitialValues = () => {
    const fields = enquiryFormConfig.fields || [];
    return fields.reduce<Record<string, string>>((acc, field) => {
      acc[field.name] = '';
      return acc;
    }, {});
  };

  const [values, setValues] = useState<Record<string, string>>(createInitialValues);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const inputClass = compact
    ? "w-full rounded-none border border-[var(--stroke)] bg-[var(--surface)] px-3 py-3 font-[family-name:var(--font-family)] text-base text-[var(--text)] outline-none dark:bg-white/5 dark:border-white/10 dark:text-white"
    : "w-full rounded-none border border-[var(--stroke)] bg-[var(--surface)] px-4 py-4 font-[family-name:var(--font-family)] text-base text-[var(--text)] outline-none dark:bg-white/5 dark:border-white/10 dark:text-white";
  const textareaClass = inputClass + " resize-none";

  const handleChange = (
    name: string,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setValues((prev) => ({
      ...prev,
      [name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    if (!websiteId) {
      setStatus('error');
      setErrorMessage('Website ID missing. Please contact support.');
      return;
    }

    setStatus('submitting');
    setErrorMessage(null);

    try {
      const response = await fetch(`${apiBaseUrl}/api/enquiries/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          websiteId,
          formData: values,
        }),
      });

      // Check if response is JSON before parsing
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('[ENQUIRY_FORM] Non-JSON response:', text.substring(0, 200));
        throw new Error('Server returned an invalid response. Please try again.');
      }

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit enquiry');
      }

      const { trackMarketingLead } = await import('@/app/utils/marketing-pixels');
      trackMarketingLead();

      setStatus('success');
      // Reset form
      setValues(createInitialValues());
    } catch (error: any) {
      setStatus('error');
      if (
        error?.message?.includes('JSON') ||
        error?.message?.includes('Unexpected token')
      ) {
        setErrorMessage('Server error occurred. Please try again or contact support.');
      } else {
        setErrorMessage(error?.message || 'Something went wrong. Please try again.');
      }
      console.error('[ENQUIRY_FORM] Submission error:', error);
    }
  };

  const renderField = (field: any) => {
    const commonProps = {
      name: field.name,
      required: field.required,
      value: values[field.name] || '',
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        handleChange(field.name, e),
    };

    switch (field.type) {
      case "textarea":
        return (
          <textarea
            key={field.id}
            id={field.id}
            rows={compact ? 4 : 5}
            placeholder={field.placeholder || field.label}
            {...commonProps}
            className={`${textareaClass} ${fieldClassName ?? ""}`.trim()}
          />
        );

      case "select":
        return (
          <select
            key={field.id}
            id={field.id}
            {...commonProps}
            className={`${inputClass} min-w-0 max-w-full ${fieldClassName ?? ""}`.trim()}
          >
            <option value="">{field.placeholder || `Select ${field.label}`}</option>
            {field.options?.map((option: string, i: number) => (
              <option key={i} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case "checkbox":
        return (
          <div key={field.id} className="flex items-center gap-3">
            <input
              type="checkbox"
              id={field.id}
              name={field.name}
              checked={Boolean(values[field.name])}
              onChange={(e) => {
                setValues((prev) => ({
                  ...prev,
                  [field.name]: e.target.checked ? "true" : "",
                }));
              }}
              required={field.required}
              className="w-auto"
            />
            <label htmlFor={field.id} className="font-[family-name:var(--font-family)] text-base text-[var(--text)] dark:text-white">
              {field.label}
            </label>
          </div>
        );

      case "radio":
        return (
          <div key={field.id} className="flex flex-col gap-1">
            <label className="mb-1 font-[family-name:var(--font-family)] text-base font-semibold text-[var(--text)] dark:text-white">
              {field.label}
            </label>
            {field.options?.map((option: string, i: number) => (
              <div key={i} className="flex items-center gap-3">
                <input
                  type="radio"
                  id={`${field.id}_${i}`}
                  name={field.name}
                  value={option}
                  checked={values[field.name] === option}
                  onChange={(e) => handleChange(field.name, e)}
                  required={field.required}
                  className="w-auto"
                />
                <label
                  htmlFor={`${field.id}_${i}`}
                  className="font-[family-name:var(--font-family)] text-base text-[var(--text)] dark:text-white"
                >
                  {option}
                </label>
              </div>
            ))}
          </div>
        );

      default:
        return (
          <input
            key={field.id}
            type={field.type}
            id={field.id}
            placeholder={field.placeholder || field.label}
            {...commonProps}
            className={`${inputClass} ${fieldClassName ?? ""}`.trim()}
          />
        );
    }
  };

  // Group fields for layout (email and phone side by side if both exist)
  const fields = enquiryFormConfig.fields || [];
  const emailField = fields.find((f) => f.type === 'email');
  const phoneField = fields.find((f) => f.type === 'tel');
  const otherFields = fields.filter(
    (f) => f.type !== 'email' && f.type !== 'tel'
  );

  const messageSuccessClass =
    "mt-4 rounded-lg border border-green-200 bg-green-50 p-3 font-[family-name:var(--font-family)] text-base text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-300";
  const messageErrorClass =
    "mt-4 rounded-lg border border-red-200 bg-red-50 p-3 font-[family-name:var(--font-family)] text-base text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300";

  const buttonClass =
    "w-full min-w-0 rounded-md border-0 font-[family-name:var(--font-family)] font-semibold cursor-pointer whitespace-normal break-words text-center leading-tight " +
    (status === "submitting"
      ? "bg-[var(--textMuted)] cursor-not-allowed opacity-70 text-[var(--surface)]"
      : "bg-[var(--accent)] text-[var(--surface)] hover:opacity-90 ") +
    (styleFamily === "bold-commercial" ? "px-8 py-4 text-lg uppercase tracking-wide" : "px-6 py-4 text-base");

  // "Other" fields split so select/checkbox/radio are only rendered once (in the last block)
  const otherTextLike = otherFields.filter(
    (f) => !["textarea", "select", "checkbox", "radio"].includes(f.type)
  );
  const otherTextarea = otherFields.filter((f) => f.type === "textarea");
  const otherSelectCheckboxRadio = otherFields.filter(
    (f) => f.type === "select" || f.type === "checkbox" || f.type === "radio"
  );

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-4 ${formClassName ?? ""}`.trim()}
    >
      {twoColumnTextFields && otherTextLike.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-6 md:gap-y-4">
          {otherTextLike.map((field) => renderField(field))}
        </div>
      ) : (
        otherTextLike.map((field) => renderField(field))
      )}

      {(emailField || phoneField) && (
        <div
          className={`grid grid-cols-1 gap-4 lg:min-w-0 ${twoColumnTextFields ? "md:grid-cols-2 md:gap-x-6 md:gap-y-4" : ""}`.trim()}
        >
          {emailField && renderField(emailField)}
          {phoneField && renderField(phoneField)}
        </div>
      )}

      {otherTextarea.map((field) => renderField(field))}

      {otherSelectCheckboxRadio.map((field) => renderField(field))}

      {submitButtonWrapperClassName ? (
        <div className={submitButtonWrapperClassName}>
          <button
            type="submit"
            disabled={status === "submitting"}
            className={`${buttonClass} ${submitButtonExtraClassName ?? ""}`.trim()}
          >
            {status === "submitting"
              ? "Sending..."
              : enquiryFormConfig.submitButtonLabel || "Submit"}
          </button>
        </div>
      ) : (
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`${buttonClass} ${submitButtonExtraClassName ?? ""}`.trim()}
        >
          {status === "submitting"
            ? "Sending..."
            : enquiryFormConfig.submitButtonLabel || "Submit"}
        </button>
      )}

      {status === "success" && (
        <div className={messageSuccessClass}>
          Thank you for your enquiry. We&apos;ll get back to you as soon as possible. We&apos;ve
          also sent a confirmation to your email.
        </div>
      )}

      {status === "error" && errorMessage && (
        <div className={messageErrorClass}>{errorMessage}</div>
      )}
    </form>
  );
}

