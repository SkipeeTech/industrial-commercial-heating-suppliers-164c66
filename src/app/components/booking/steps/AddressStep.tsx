import React from 'react';
import type { TypographyTokens, SpacingTokens } from '../../hero/types';
import { formatPostcode } from '../utils/booking-utils';

const REQUIRED_ASTERISK_COLOR = '#dc2626';

interface AddressStepProps {
  data: {
    address_line1: string;
    address_line2: string;
    postcode: string;
    city: string;
  };
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  primaryColor: string;
  Button: any;
}

export function AddressStep({
  data,
  onChange,
  errors,
  typography,
  spacing,
  primaryColor,
  Button,
}: AddressStepProps) {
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

  const errorStyle: React.CSSProperties = {
    color: REQUIRED_ASTERISK_COLOR,
    fontSize: typography.body.size,
    fontFamily: 'var(--font-family)',
    marginTop: spacing.xs || '6px',
  };

  const handlePostcodeChange = (value: string) => {
    onChange('postcode', formatPostcode(value));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
      <div>
        <label htmlFor="postcode" style={labelStyle}>
          Postcode <span style={{ color: REQUIRED_ASTERISK_COLOR }}>*</span>
        </label>
        <input
          id="postcode"
          type="text"
          value={data.postcode}
          onChange={(e) => handlePostcodeChange(e.target.value)}
          className="w-full rounded-md border bg-[var(--surface)] text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
          style={{
            ...inputStyle,
            borderColor: errors.postcode
              ? REQUIRED_ASTERISK_COLOR
              : 'rgba(148,163,184,0.65)',
          }}
          placeholder="SW1A 1AA"
          required
        />
        {errors.postcode && (
          <div style={errorStyle}>{errors.postcode}</div>
        )}
      </div>

      <div>
        <label htmlFor="address_line1" style={labelStyle}>
          Address Line 1 <span style={{ color: REQUIRED_ASTERISK_COLOR }}>*</span>
        </label>
        <input
          id="address_line1"
          type="text"
          value={data.address_line1}
          onChange={(e) => onChange('address_line1', e.target.value)}
          className="w-full rounded-md border bg-[var(--surface)] text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
          style={{
            ...inputStyle,
            borderColor: errors.address_line1
              ? REQUIRED_ASTERISK_COLOR
              : 'rgba(148,163,184,0.65)',
          }}
          placeholder="Street address"
          required
        />
        {errors.address_line1 && (
          <div style={errorStyle}>{errors.address_line1}</div>
        )}
      </div>

      <div>
        <label htmlFor="address_line2" style={labelStyle}>
          Address Line 2
        </label>
        <input
          id="address_line2"
          type="text"
          value={data.address_line2}
          onChange={(e) => onChange('address_line2', e.target.value)}
          className="w-full rounded-md border bg-[var(--surface)] text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
          style={{
            ...inputStyle,
            borderColor: 'rgba(148,163,184,0.65)',
          }}
          placeholder="Apartment, suite, etc. (optional)"
        />
      </div>

      <div>
        <label htmlFor="city" style={labelStyle}>
          City <span style={{ color: REQUIRED_ASTERISK_COLOR }}>*</span>
        </label>
        <input
          id="city"
          type="text"
          value={data.city}
          onChange={(e) => onChange('city', e.target.value)}
          className="w-full rounded-md border bg-[var(--surface)] text-[var(--text)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
          style={{
            ...inputStyle,
            borderColor: errors.city
              ? REQUIRED_ASTERISK_COLOR
              : 'rgba(148,163,184,0.65)',
          }}
          placeholder="City"
          required
        />
        {errors.city && (
          <div style={errorStyle}>{errors.city}</div>
        )}
      </div>
    </div>
  );
}
