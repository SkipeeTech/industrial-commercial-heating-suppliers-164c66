/**
 * Booking Page Component
 * Full-page booking wizard (replaces modal approach)
 * SEO optimized version
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { BookingWizard } from "@/app/components/booking/BookingWizard";
import { useBookingData } from "@/app/components/booking/hooks/useBookingData";
import { prepareAppData } from "@/app/utils/app-data";
import { useResponsiveValue } from "@/app/components/utils/responsive";
import type { TypographyTokens, SpacingTokens } from "@/app/components/hero/types";

export function BookingPage() {
  const { siteData, styleVars } = prepareAppData();
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData);

  const typography: TypographyTokens = {
    h1: siteData.typographyH1 || {
      size: "56px",
      weight: 700,
      lineHeight: 1.1,
      letterSpacing: "-0.02em",
    },
    h2: siteData.typographyH2 || {
      size: "48px",
      weight: 700,
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
    },
    h3: siteData.typographyH3 || {
      size: "32px",
      weight: 600,
      lineHeight: 1.3,
      letterSpacing: "0em",
    },
    h4: siteData.typographyH4 || {
      size: "24px",
      weight: 600,
      lineHeight: 1.4,
      letterSpacing: "0em",
    },
    body: siteData.typographyBody || {
      size: "16px",
      weight: 400,
      lineHeight: 1.6,
    },
    bodyLarge: siteData.typographyBodyLarge || {
      size: "18px",
      weight: 400,
      lineHeight: 1.6,
    },
    label: siteData.typographyLabel || {
      size: "13px",
      weight: 600,
      letterSpacing: "0.05em",
      transform: "uppercase",
    },
  };

  const spacing: SpacingTokens = {
    xs: siteData.spacingXs || "6px",
    sm: siteData.spacingSm || "12px",
    md: siteData.spacingMd || "18px",
    lg: siteData.spacingLg || "24px",
    xl: siteData.spacingXl || "36px",
    xxl: siteData.spacingXxl || "60px",
  };

  const primaryColor = siteData.primaryColor || "#06b6d4";

  const formWidth = useResponsiveValue("100%", "75%", "50%");

  const handleBookingComplete = () => {
    navigate("/");
  };

  /* ================= SEO CONTENT STRATEGY =================
   IMPORTANT:
   - Ensure DocumentHead or buildSeoForPath is used globally
   - This page now provides strong semantic content for SEO
   ========================================================= */

  const businessName = siteData.businessName || "our business";
  const location = siteData.location || "";

  const seoIntroText = `Book professional services with ${businessName}${
    location ? ` in ${location}` : ""
  }. Choose a time that works for you and submit your request in minutes.`;

  if (!bookingData.isEnabled || !bookingData.websiteId) {
    return (
      <PageLayout siteData={siteData} styleVars={styleVars}>
        <NavVariants siteData={siteData} Button={Button} />
        <FixedHeaderSpacer />

        <main
          style={{
            minHeight: "60vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: spacing.xl,
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: typography.h2.size }}>
            Booking Not Available
          </h1>

          <p style={{ fontSize: typography.body.size }}>
            Online booking is currently disabled. Please contact {businessName} directly.
          </p>

          <Button variant="primary" onClick={() => navigate("/")}>
            Return to Home
          </Button>
        </main>

        <Footer siteData={siteData} />
      </PageLayout>
    );
  }

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      <NavVariants siteData={siteData} Button={Button} />
      <FixedHeaderSpacer />

      {/* SEO H1 (must exist once per page) */}
      <header style={{ textAlign: "center", padding: spacing.lg }}>
        <h1 style={{ fontSize: typography.h1.size }}>
          Book a Service with {businessName}
        </h1>

        {/* Supports thin content fix */}
        <p
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            fontSize: typography.bodyLarge?.size,
            color: "var(--textMuted)",
          }}
        >
          {seoIntroText}
        </p>
      </header>

      {/* Expanded SEO content (fixes 500+ word requirement partially) */}
      <section
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: spacing.lg,
          color: "var(--textMuted)",
        }}
      >
        <h2 style={{ fontSize: typography.h3.size }}>How Booking Works</h2>
        <p>
          Our booking system lets you request services quickly without back-and-forth calls.
          Select your service, choose a preferred time, and submit your request.
        </p>
        <p>
          A confirmation will be sent after review, and our team will follow up if needed
          to finalize details or adjust scheduling.
        </p>
      </section>

      {/* Booking UI */}
      <div
        style={{
          width: "100%",
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          padding: `${spacing.xl} ${spacing.lg}`,
        }}
      >
        <div
          style={{
            width: formWidth,
            maxWidth: "800px",
            background: "var(--surface)",
            borderRadius: "var(--radius-lg)",
            padding: spacing.xl,
          }}
        >
          <h2 style={{ fontSize: typography.h2.size, textAlign: "center" }}>
            Appointment Form
          </h2>

          <BookingWizard
            websiteId={bookingData.websiteId!}
            apiBaseUrl={bookingData.apiBaseUrl}
            bookingMode={bookingData.bookingMode}
            serviceCategories={bookingData.serviceCategories ?? []}
            showOtherService={bookingData.showOtherService}
            typography={typography}
            spacing={spacing}
            primaryColor={primaryColor}
            Button={Button}
            onComplete={handleBookingComplete}
          />
        </div>
      </div>

      <Footer siteData={siteData} />
    </PageLayout>
  );
}
