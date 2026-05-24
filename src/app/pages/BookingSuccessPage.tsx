/**
 * Booking success page – shown after payment (Stripe redirect) or when linked with ref + view URL.
 * Reads reference / ref_last4, postcode, and view_booking_url from query.
 */

import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";
import { useResponsiveValue } from "@/app/components/utils/responsive";
import type { TypographyTokens, SpacingTokens } from "@/app/components/hero/types";

export function BookingSuccessPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { siteData, styleVars } = prepareAppData();
  const reference = searchParams.get("reference") || searchParams.get("ref_last4") || "";
  const postcode = searchParams.get("postcode") || "";
  const viewBookingUrl = searchParams.get("view_booking_url") || searchParams.get("manage_url") || "";

  const typography: TypographyTokens = {
    h1: siteData.typographyH1 || { size: "56px", weight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" },
    h2: siteData.typographyH2 || { size: "48px", weight: 700, lineHeight: 1.2, letterSpacing: "-0.01em" },
    h3: siteData.typographyH3 || { size: "32px", weight: 600, lineHeight: 1.3, letterSpacing: "0em" },
    h4: siteData.typographyH4 || { size: "24px", weight: 600, lineHeight: 1.4, letterSpacing: "0em" },
    body: siteData.typographyBody || { size: "16px", weight: 400, lineHeight: 1.6 },
    bodyLarge: siteData.typographyBodyLarge || { size: "18px", weight: 400, lineHeight: 1.6 },
    label: siteData.typographyLabel || { size: "13px", weight: 600, letterSpacing: "0.05em", transform: "uppercase" },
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

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      <NavVariants siteData={siteData} Button={Button} />
      <FixedHeaderSpacer />
      <div
        style={{
          width: "100%",
          minHeight: "80vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: `${spacing.xl} ${spacing.lg}`,
        }}
      >
        <div style={{ width: formWidth, maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "rgba(34, 197, 94, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
              marginBottom: spacing.md,
            }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#16a34a"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1
            style={{
              fontSize: typography.h3.size,
              fontFamily: "var(--font-family)",
              fontWeight: 600,
              color: "var(--text)",
              marginBottom: spacing.sm,
            }}
          >
            Booking confirmed! Payment received.
          </h1>

          {reference && (
            <div
              style={{
                fontSize: typography.h4.size,
                fontFamily: "var(--font-family)",
                fontWeight: 600,
                color: primaryColor,
                marginBottom: spacing.md,
                padding: spacing.md,
                background: `${primaryColor}15`,
                borderRadius: "var(--radius-md)",
              }}
            >
              Reference (last 4 digits): {reference}
              {postcode && (
                <div style={{ marginTop: spacing.xs, fontSize: typography.body.size, opacity: 0.9 }}>
                  Postcode: {postcode}
                </div>
              )}
            </div>
          )}

          {viewBookingUrl && (
            <div style={{ marginTop: spacing.md, marginBottom: spacing.xl }}>
              <p
                style={{
                  fontSize: typography.body.size,
                  fontFamily: "var(--font-family)",
                  color: "var(--text)",
                  marginBottom: spacing.sm,
                }}
              >
                View your booking:
              </p>
              <a
                href={viewBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  backgroundColor: primaryColor,
                  color: "#fff",
                  padding: `${spacing.sm} ${spacing.md}`,
                  borderRadius: "var(--radius-md)",
                  fontWeight: 600,
                  textDecoration: "none",
                  fontFamily: "var(--font-family)",
                  fontSize: typography.body.size,
                }}
              >
                View your booking
              </a>
            </div>
          )}

          <Button
            variant="primary"
            onClick={() => navigate("/")}
            style={{
              padding: `${spacing.md} ${spacing.lg}`,
              fontSize: typography.body.size,
              background: primaryColor,
              color: "#ffffff",
            }}
          >
            Return to Home
          </Button>
        </div>
      </div>
      <Footer siteData={siteData} />
    </PageLayout>
  );
}
