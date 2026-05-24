import React from "react";
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";
import { sanitizeLegalHtml } from "@/app/utils/sanitize-html";

const PLACEHOLDER_TERMS =
  "These terms set out the basic rules for using this website and for making enquiries or booking services. Please replace this placeholder text with your own Terms & Conditions before the site goes live.";

export function TermsPage() {
  const { siteData, styleVars } = prepareAppData();

  const rawContent: string = siteData?.termsContent ?? PLACEHOLDER_TERMS;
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
          Terms &amp; Conditions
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
            {contentToRender || PLACEHOLDER_TERMS}
          </p>
        )}
      </div>
      <Footer siteData={siteData} />
    </PageLayout>
  );
}

