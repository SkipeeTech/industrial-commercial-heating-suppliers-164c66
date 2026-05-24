/**
 * Error page shown when something goes wrong (error boundary fallback).
 * Uses design tokens so it matches site branding.
 */

import React from "react";

interface ErrorPageProps {
  error?: Error | null;
  siteData?: any;
  styleVars: React.CSSProperties;
}

export function ErrorPage({ error, siteData, styleVars }: ErrorPageProps) {
  const message = error instanceof Error ? error.message : String(error ?? "Something went wrong");

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{
        ...styleVars,
        background: "var(--bg)",
        color: "var(--text)",
        transition: "background-color 0.25s ease, color 0.25s ease",
      }}
    >
      <div className="max-w-md w-full text-center">
        <h1
          className="text-2xl font-semibold mb-3"
          style={{ color: "var(--text)" }}
        >
          Something went wrong
        </h1>
        <p
          className="mb-6 opacity-90"
          style={{ color: "var(--text)" }}
        >
          We’re sorry, but something unexpected happened. Please try again or return to the home page.
        </p>
        {message && (
          <pre
            className="text-left text-sm p-4 rounded-md mb-6 overflow-auto max-h-32"
            style={{
              background: "color-mix(in srgb, var(--text) 12%, var(--bg))",
              color: "var(--text)",
              border: "1px solid var(--stroke)",
            }}
          >
            {message}
          </pre>
        )}
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-none px-6 py-3 font-semibold text-white no-underline transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--accent)" }}
        >
          Back to home
        </a>
      </div>
    </div>
  );
}
