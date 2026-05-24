import React from "react";
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";
import { sanitizeLegalHtml } from "@/app/utils/sanitize-html";

const PLACEHOLDER_PRIVACY =
  "This website collects and uses personal data only as needed to respond to enquiries, manage bookings and improve our services. Please replace this placeholder text with your own Privacy Policy before the site goes live.";

export function PrivacyPolicyPage() {
  const { siteData, styleVars } = prepareAppData();

  const rawContent: string = siteData?.privacyContent ?? PLACEHOLDER_PRIVACY;
  const isHtml = rawContent.trim().startsWith("<");
  const contentToRender = isHtml ? sanitizeLegalHtml(rawContent) : rawContent;

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      <NavVariants siteData={siteData} Button={Button} />
      <FixedHeaderSpacer />
      <div
        style={{
          padding: "2rem 1.5rem",
          maxWidth: "48rem",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
            color: "var(--text)",
          }}
        >
          Privacy Policy
        </h1>
        <p
          style={{
            color: "var(--textMuted)",
            marginBottom: "2rem",
            fontSize: "0.875rem",
          }}
        >
          Last updated:{" "}
          {new Date().toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
        {isHtml && contentToRender ? (
          <div
            className="legal-content"
            dangerouslySetInnerHTML={{ __html: contentToRender }}
          />
        ) : (
          <p
            style={{
              color: "var(--text)",
              lineHeight: 1.6,
              whiteSpace: "pre-line",
            }}
          >
            {contentToRender || PLACEHOLDER_PRIVACY}
          </p>
        )}
      </div>
      <Footer siteData={siteData} />
    </PageLayout>
  );
}

