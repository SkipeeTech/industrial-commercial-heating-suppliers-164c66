import React from 'react';
import type { TypographyTokens, SpacingTokens } from '../../hero/types';
import { validateEmail, validateUKPhone, formatUKPhone } from '../utils/booking-utils';

interface CustomerDetailsStepProps {
  data: {
    customer_name: string;
    customer_email: string;
    customer_phone: string;
  };
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  primaryColor: string;
  Button: any;
}

export function CustomerDetailsStep({
  data,
  onChange,
  errors,
  typography,
  spacing,
  primaryColor,
  Button,
}: CustomerDetailsStepProps) {
  const handleChange = (field: string, value: string) => {
    // Format phone number as user types
    if (field === 'customer_phone' && value) {
      const formatted = formatUKPhone(value);
      onChange(field, formatted);
    } else {
      onChange(field, value);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: `${spacing.sm} ${spacing.md}`,
    fontSize: typography.body.size,
    fontFamily: 'var(--font-family)',
    borderRadius: 'var(--radius-md)',
    background: 'var(--surface)',
    color: 'var(--text)',
  };

  const labelStyle: React.CSSProperties = {
    fontSize: typography.body.size,
    fontFamily: 'var(--font-family)',
    fontWeight: 600,
    color: 'var(--text)',
    marginBottom: spacing.xs || '6px',
    display: 'block',
  };

  const requiredAsteriskColor = '#dc2626';
  const errorStyle: React.CSSProperties = {
    color: requiredAsteriskColor,
    fontSize: typography.body.size,
    fontFamily: 'var(--font-family)',
    marginTop: spacing.xs || '6px',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
      <div>
        <label htmlFor="customer_name" style={labelStyle}>
          Full Name <span style={{ color: requiredAsteriskColor }}>*</span>
        </label>
        <input
          id="customer_name"
          type="text"
          value={data.customer_name}
          onChange={(e) => handleChange('customer_name', e.target.value)}
          className="w-full rounded-md border bg-[var(--surface)] text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
          style={{
            ...inputStyle,
            borderColor: errors.customer_name
              ? requiredAsteriskColor
              : 'rgba(148,163,184,0.65)',
          }}
          placeholder="John Smith"
          required
        />
        {errors.customer_name && (
          <div style={errorStyle}>{errors.customer_name}</div>
        )}
      </div>

      <div>
        <label htmlFor="customer_email" style={labelStyle}>
          Email Address <span style={{ color: requiredAsteriskColor }}>*</span>
        </label>
        <input
          id="customer_email"
          type="email"
          value={data.customer_email}
          onChange={(e) => handleChange('customer_email', e.target.value)}
          className="w-full rounded-md border bg-[var(--surface)] text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
          style={{
            ...inputStyle,
            borderColor: errors.customer_email
              ? requiredAsteriskColor
              : 'rgba(148,163,184,0.65)',
          }}
          placeholder="john@example.com"
          required
        />
        {errors.customer_email && (
          <div style={errorStyle}>{errors.customer_email}</div>
        )}
      </div>

      <div>
        <label htmlFor="customer_phone" style={labelStyle}>
          Phone Number <span style={{ color: requiredAsteriskColor }}>*</span>
        </label>
        <input
          id="customer_phone"
          type="tel"
          value={data.customer_phone}
          onChange={(e) => handleChange('customer_phone', e.target.value)}
          className="w-full rounded-md border bg-[var(--surface)] text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
          style={{
            ...inputStyle,
            borderColor: errors.customer_phone
              ? requiredAsteriskColor
              : 'rgba(148,163,184,0.65)',
          }}
          placeholder="07123 456789"
          required
        />
        {errors.customer_phone && (
          <div style={errorStyle}>{errors.customer_phone}</div>
        )}
      </div>
    </div>
  );
}
