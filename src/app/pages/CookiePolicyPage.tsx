import React from "react";
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";
import {
  TEMPLATE_COOKIES,
  groupCookiesByType,
  type CookieType,
} from "@/app/utils/cookie-audit";
import { clearConsentCookie } from "@/app/utils/cookie-consent";

const TYPE_LABELS: Record<CookieType, string> = {
  essential: "Essential",
  preference: "Preference",
  analytics: "Analytics",
  marketing: "Marketing",
};

export function CookiePolicyPage() {
  const { siteData, styleVars } = prepareAppData();
  const groups = groupCookiesByType(TEMPLATE_COOKIES);

  const handleManageCookies = () => {
    clearConsentCookie();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("open-cookie-banner"));
    }
  };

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
          Cookie Policy
        </h1>
        <p style={{ color: "var(--textMuted)", marginBottom: "2rem", fontSize: "0.875rem" }}>
          Last updated:{" "}
          {new Date().toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--text)" }}>
            What are cookies?
          </h2>
          <p style={{ color: "var(--textMuted)", marginBottom: "1rem", lineHeight: 1.6 }}>
            Cookies are small text files stored on your device when you visit a website.
            We use them to remember your choices and to improve this site, in line with UK law (PECR and UK GDPR).
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--text)" }}>
            Cookies we use
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                border: "1px solid var(--stroke)",
                borderRadius: "4px",
              }}
            >
              <thead>
                <tr style={{ background: "var(--surface)" }}>
                  <th style={{ padding: "0.75rem", textAlign: "left", color: "var(--text)", fontWeight: 600 }}>Name</th>
                  <th style={{ padding: "0.75rem", textAlign: "left", color: "var(--text)", fontWeight: 600 }}>Purpose</th>
                  <th style={{ padding: "0.75rem", textAlign: "left", color: "var(--text)", fontWeight: 600 }}>Duration</th>
                  <th style={{ padding: "0.75rem", textAlign: "left", color: "var(--text)", fontWeight: 600 }}>Type</th>
                </tr>
              </thead>
              <tbody style={{ color: "var(--textMuted)", fontSize: "0.875rem" }}>
                {(Object.keys(groups) as CookieType[]).map((type) =>
                  groups[type].map((c) => (
                    <tr key={c.name} style={{ borderTop: "1px solid var(--stroke)" }}>
                      <td style={{ padding: "0.75rem", fontFamily: "monospace" }}>{c.name}</td>
                      <td style={{ padding: "0.75rem" }}>{c.purpose}</td>
                      <td style={{ padding: "0.75rem" }}>{c.duration}</td>
                      <td style={{ padding: "0.75rem" }}>{TYPE_LABELS[c.type]}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--text)" }}>
            How to change your preferences
          </h2>
          <p style={{ color: "var(--textMuted)", marginBottom: "0.75rem", lineHeight: 1.6 }}>
            You can change your cookie choices at any time. Click the link below to reopen the cookie banner.
          </p>
          <Button variant="primary" size="sm" onClick={handleManageCookies}>
            Manage cookies
          </Button>
        </section>
      </div>
      <Footer siteData={siteData} />
    </PageLayout>
  );
}
