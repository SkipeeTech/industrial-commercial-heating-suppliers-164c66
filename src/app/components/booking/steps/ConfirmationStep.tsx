import React, { useState } from 'react';
import type { TypographyTokens, SpacingTokens } from '../../hero/types';
import { formatDateDisplay, formatTimeSlot } from '../utils/booking-utils';

interface ConfirmationStepProps {
  booking: {
    id?: string;
    booking_reference?: string;
    ref_last4?: string;
    postcode?: string;
    status?: string;
    confirmed_date?: string;
    confirmed_start_time?: string;
    confirmed_end_time?: string;
    requested_slots?: Array<{ date: string; start_time: string; end_time: string }>;
    view_booking_url?: string;
  };
  bookingMode: 'instant' | 'request';
  websiteId?: string;
  apiBaseUrl?: string;
  customerEmail?: string;
  /** Summary of selected services (e.g. from formData.selected_services + publicServices) */
  serviceSummary?: Array<{ name: string; base_quantity: number; addOnsSummary?: string }>;
  /** Client-calculated estimate total when services were selected */
  estimateTotal?: number;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  primaryColor: string;
  Button: any;
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2 }).format(value);
}

export function ConfirmationStep({
  booking,
  bookingMode,
  serviceSummary,
  estimateTotal,
  typography,
  spacing,
  primaryColor,
  Button,
}: ConfirmationStepProps) {
  const successIconStyle: React.CSSProperties = {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'rgba(34, 197, 94, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto',
    marginBottom: spacing.md,
  };

  const checkmarkStyle: React.CSSProperties = {
    width: '32px',
    height: '32px',
    color: '#16a34a',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: typography.h3.size,
    fontFamily: 'var(--font-family)',
    fontWeight: 600,
    color: 'var(--text)',
    textAlign: 'center' as const,
    marginBottom: spacing.sm,
  };

  const textStyle: React.CSSProperties = {
    fontSize: typography.body.size,
    fontFamily: 'var(--font-family)',
    color: 'var(--text)',
    textAlign: 'center' as const,
    marginBottom: spacing.md,
  };

  const referenceStyle: React.CSSProperties = {
    fontSize: typography.h4.size,
    fontFamily: 'var(--font-family)',
    fontWeight: 600,
    color: primaryColor,
    textAlign: 'center' as const,
    marginBottom: spacing.md,
    padding: spacing.md,
    background: `${primaryColor}15`,
    borderRadius: 'var(--radius-md)',
  };

  const detailsStyle: React.CSSProperties = {
    padding: spacing.md,
    background: 'var(--surfaceAlt)',
    borderRadius: 'var(--radius-md)',
    marginBottom: spacing.md,
  };

  const detailRowStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: `${spacing.xs || '6px'} 0`,
    fontSize: typography.body.size,
    fontFamily: 'var(--font-family)',
    borderBottom: '1px solid var(--stroke)',
  };

  const linkStyle: React.CSSProperties = {
    color: primaryColor,
    textDecoration: 'underline',
    fontSize: typography.body.size,
    fontFamily: 'var(--font-family)',
  };

  const [copied, setCopied] = useState(false);

  const viewBookingUrl = booking.view_booking_url;
  const handleCopyLink = () => {
    if (!viewBookingUrl) return;
    navigator.clipboard.writeText(viewBookingUrl).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => {}
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={successIconStyle}>
        <svg
          style={checkmarkStyle}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h3 style={titleStyle}>
        {bookingMode === 'instant' ? 'Booking Confirmed!' : 'Booking Request Submitted!'}
      </h3>

      {(booking.ref_last4 || booking.booking_reference) && (
        <div style={referenceStyle}>
          <div>Reference (last 4 digits): {booking.ref_last4 ?? booking.booking_reference?.slice(-4) ?? '—'}</div>
          {booking.postcode && (
            <div style={{ marginTop: spacing.xs, fontSize: typography.body.size, opacity: 0.9 }}>
              Postcode: {booking.postcode}
            </div>
          )}
          <div style={{ marginTop: spacing.xs, fontSize: typography.small?.size || '12px', opacity: 0.85 }}>
            Use these to view your booking at the link below.
          </div>
        </div>
      )}

      <div style={detailsStyle}>
        {serviceSummary && serviceSummary.length > 0 && (
          <>
            <div style={{ ...detailRowStyle, fontWeight: 600, borderBottom: '2px solid var(--stroke)' }}>
              Services
            </div>
            {serviceSummary.map((item, idx) => (
              <div key={idx} style={detailRowStyle}>
                <span>{item.name} {item.base_quantity > 1 ? `× ${item.base_quantity}` : ''}</span>
                {item.addOnsSummary && <span style={{ fontSize: '0.9em', color: 'var(--textMuted)' }}>{item.addOnsSummary}</span>}
              </div>
            ))}
            {typeof estimateTotal === 'number' && (
              <div style={{ ...detailRowStyle, fontWeight: 600, marginTop: spacing.sm, borderBottom: 'none' }}>
                <span>Estimate total</span>
                <span>{formatPrice(estimateTotal)}</span>
              </div>
            )}
          </>
        )}

        {bookingMode === 'instant' && booking.confirmed_date && (
          <>
            <div style={detailRowStyle}>
              <span style={{ fontWeight: 600 }}>Date:</span>
              <span>{formatDateDisplay(booking.confirmed_date)}</span>
            </div>
            {booking.confirmed_start_time && booking.confirmed_end_time && (
              <div style={detailRowStyle}>
                <span style={{ fontWeight: 600 }}>Time:</span>
                <span>{formatTimeSlot(booking.confirmed_start_time, booking.confirmed_end_time)}</span>
              </div>
            )}
          </>
        )}

        {bookingMode === 'request' && booking.requested_slots && booking.requested_slots.length > 0 && (
          <div>
            <div style={{ ...detailRowStyle, fontWeight: 600, borderBottom: '2px solid var(--stroke)' }}>
              Preferred Time Slots:
            </div>
            {booking.requested_slots.map((slot, index) => (
              <div key={index} style={detailRowStyle}>
                <span>{formatDateDisplay(slot.date)}</span>
                <span>{formatTimeSlot(slot.start_time, slot.end_time)}</span>
              </div>
            ))}
          </div>
        )}

        {bookingMode === 'request' && (
          <div style={{ 
            marginTop: spacing.md, 
            padding: spacing.sm, 
            background: 'rgba(59, 130, 246, 0.1)',
            borderRadius: 'var(--radius-md)',
            fontSize: typography.body.size,
            color: 'var(--text)',
          }}>
            Your booking request has been submitted. We'll contact you shortly to confirm your preferred time slot.
          </div>
        )}
      </div>

      {viewBookingUrl && (
        <div style={{ textAlign: 'center', marginTop: spacing.md, width: '100%', maxWidth: '360px' }}>
          <p style={{ ...textStyle, marginBottom: spacing.md }}>
            View your booking:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
            <a
              href={viewBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: primaryColor,
                color: '#fff',
                padding: `${spacing.sm} ${spacing.md}`,
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                textDecoration: 'none',
                textAlign: 'center',
                display: 'inline-block',
              }}
            >
              View booking
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              style={{
                padding: `${spacing.sm} ${spacing.md}`,
                border: `1px solid var(--stroke)`,
                borderRadius: 'var(--radius-md)',
                background: 'var(--surfaceAlt)',
                color: 'var(--text)',
                fontSize: typography.body.size,
                fontFamily: 'var(--font-family)',
                cursor: 'pointer',
              }}
            >
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>
          <p style={{ ...textStyle, marginTop: spacing.sm, fontSize: typography.small?.size || '12px', color: 'var(--textMuted)' }}>
            We&apos;ve also emailed you the details.
          </p>
        </div>
      )}
    </div>
  );
}
