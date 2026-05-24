/**
 * 404 Not Found page.
 * Uses design tokens so it matches site branding.
 */

import React from "react";
import { Link } from "react-router-dom";
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";

export function NotFoundPage() {
  const { siteData, styleVars } = prepareAppData();

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      <NavVariants siteData={siteData} Button={Button} />
      <FixedHeaderSpacer />
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center px-4"
        style={{ padding: "4rem 1.5rem" }}
      >
        <p
          className="text-6xl font-bold mb-2 tabular-nums"
          style={{ color: "var(--accent)" }}
        >
          404
        </p>
        <h1
          className="text-2xl font-semibold mb-3"
          style={{ color: "var(--text)" }}
        >
          Page not found
        </h1>
        <p
          className="text-center max-w-md mb-8 opacity-90"
          style={{ color: "var(--text)" }}
        >
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-none px-6 py-3 font-semibold text-white no-underline transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--accent)" }}
        >
          Back to home
        </Link>
      </div>
      <Footer siteData={siteData} />
    </PageLayout>
  );
}
