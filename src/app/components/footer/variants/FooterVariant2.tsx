/**
 * Footer Variant 2: Centered “registry” (sections-vars variant 3)
 * Brand + social, then a single soft card with titled link columns — distinct from V0/V1.
 */

import React from "react";
import { useFooterData } from "../hooks/useFooterData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { FooterTrustBadges } from "../components/FooterTrustBadges";
import { NavLink } from "../../nav/NavLink";
import { buildFooterNavColumns, hasAnySocialLink } from "../utils/footer-utils";
import { FooterSocial } from "../components/FooterSocial";

const footerV2LinkClass =
  "block w-full text-sm text-[var(--text)] opacity-90 no-underline transition-colors hover:text-[var(--accent)] hover:opacity-100 [font-family:var(--font-family)]";

export function FooterVariant2({ siteData }: { siteData: any }) {
  const data = useFooterData(siteData);
  const pageMode = data.pageMode || "single";
  const styleVars = getSectionStyleVars(siteData.sectionTokens?.footer);

  const navColumns = buildFooterNavColumns(data.footerLinks);
  const tagline =
    typeof data.manifesto === "string" && data.manifesto.trim().length > 0
      ? data.manifesto.trim()
      : typeof data.tagline === "string" && data.tagline.trim().length > 0
        ? data.tagline.trim()
        : "";

  return (
    <footer id="footer" className="w-full overflow-hidden text-[var(--text)] bg-[var(--bg)]" style={{ ...styleVars, background: "var(--bg)" }}>
      <div className="h-0.5 w-full bg-[var(--accent)]" aria-hidden />
      <div className={`${CONTENT_PADDING_X} pt-10 pb-10 md:pt-14 md:pb-14`}>
        <div className="mx-auto w-full max-w-[1100px]">
          <div className="mb-8 text-center md:mb-10">
            <p className="font-[family-name:var(--font-family)] text-3xl font-bold tracking-tight text-[var(--text)] md:text-4xl">
              {data.businessName}
            </p>
            {tagline ? (
              <p className="mx-auto mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-[var(--textMuted)] md:text-base">
                {tagline}
              </p>
            ) : null}
          </div>

          {hasAnySocialLink(data.socialLinks) ? (
            <div className="mb-8 flex justify-center md:mb-10">
              <FooterSocial
                socialLinks={data.socialLinks}
                typography={data.typography}
                spacing={data.spacing}
                variant="icons-only"
              />
            </div>
          ) : null}

          {navColumns.length > 0 ? (
            <div
              className={[
                "rounded-2xl border border-[var(--stroke)] bg-[color-mix(in_srgb,var(--surface)_52%,transparent)]",
                "px-5 py-8 shadow-[0_1px_0_color-mix(in_srgb,var(--accent)_12%,transparent)]",
                "ring-1 ring-[color-mix(in_srgb,var(--text)_6%,transparent)] backdrop-blur-sm md:px-10 md:py-10",
              ].join(" ")}
            >
              <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                {navColumns.map((column, index) => (
                  <div key={index} className="min-w-0 text-center sm:text-left">
                    <h3 className="mb-4 font-[family-name:var(--font-family)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                      {column.title}
                    </h3>
                    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                      {column.links.map(
                        (link: { label: string; href?: string }, linkIndex: number) => (
                          <li key={linkIndex}>
                            {link.href?.startsWith("#") && pageMode === "single" ? (
                              <NavLink
                                to={link.href.slice(1)}
                                pageMode="single"
                                className={footerV2LinkClass}
                              >
                                {link.label}
                              </NavLink>
                            ) : (
                              <a href={link.href || "#"} className={footerV2LinkClass}>
                                {link.label}
                              </a>
                            )}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {data.trustItems.length > 0 ? (
            <div className="mt-10 md:mt-12">
              <FooterTrustBadges
                trustItems={data.trustItems}
                iconNames={{ trust: data.iconNames.trust }}
                typography={data.typography}
                spacing={data.spacing}
                variant="horizontal"
              />
            </div>
          ) : null}

          <div className="mt-10 border-t border-[var(--stroke)] pt-8 text-center md:mt-12 md:pt-10">
            <p className="text-sm text-[var(--text)] opacity-75">
              {data.copyrightText ||
                `© ${new Date().getFullYear()} ${data.businessName}. All rights reserved.`}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
