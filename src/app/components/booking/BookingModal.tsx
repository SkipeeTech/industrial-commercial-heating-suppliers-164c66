import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { BookingWizard } from './BookingWizard';
import { useBookingData } from './hooks/useBookingData';
import type { TypographyTokens, SpacingTokens } from '../hero/types';

interface BookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  siteData: any;
  Button: any;
}

export function BookingModal({
  open,
  onOpenChange,
  siteData,
  Button,
}: BookingModalProps) {
  const bookingData = useBookingData(siteData);

  // Don't render if booking is not enabled
  if (!bookingData.isEnabled || !bookingData.websiteId) {
    return null;
  }

  // Extract typography tokens
  const typography: TypographyTokens = {
    h1: siteData.typographyH1 || {
      size: '56px',
      weight: 700,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
    },
    h2: siteData.typographyH2 || {
      size: '48px',
      weight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
    },
    h3: siteData.typographyH3 || {
      size: '32px',
      weight: 600,
      lineHeight: 1.3,
      letterSpacing: '0em',
    },
    h4: siteData.typographyH4 || {
      size: '24px',
      weight: 600,
      lineHeight: 1.4,
      letterSpacing: '0em',
    },
    body: siteData.typographyBody || {
      size: '16px',
      weight: 400,
      lineHeight: 1.6,
    },
    bodyLarge: siteData.typographyBodyLarge || {
      size: '18px',
      weight: 400,
      lineHeight: 1.6,
    },
    label: siteData.typographyLabel || {
      size: '13px',
      weight: 600,
      letterSpacing: '0.05em',
      transform: 'uppercase',
    },
  };

  // Extract spacing tokens
  const spacing: SpacingTokens = {
    xs: siteData.spacingXs || '6px',
    sm: siteData.spacingSm || '12px',
    md: siteData.spacingMd || '18px',
    lg: siteData.spacingLg || '24px',
    xl: siteData.spacingXl || '36px',
    xxl: siteData.spacingXxl || '60px',
  };

  const primaryColor = siteData.primaryColor || '#06b6d4';

  const dialogContentStyle: React.CSSProperties = {
    maxWidth: '700px',
    maxHeight: '90vh',
    overflowY: 'auto' as const,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: typography.h3.size,
    fontFamily: 'var(--font-family)',
    fontWeight: 600,
    color: 'var(--text)',
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent style={dialogContentStyle}>
        <DialogHeader>
          <DialogTitle style={titleStyle}>Book a Service</DialogTitle>
        </DialogHeader>
        <BookingWizard
          websiteId={bookingData.websiteId!}
          apiBaseUrl={bookingData.apiBaseUrl}
          bookingMode={bookingData.bookingMode}
          serviceCategories={bookingData.serviceCategories}
          typography={typography}
          spacing={spacing}
          primaryColor={primaryColor}
          Button={Button}
          onComplete={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
