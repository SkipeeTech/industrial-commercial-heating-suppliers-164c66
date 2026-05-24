/**
 * Footer Variant 1: Compact — social row, contact/address + nav columns
 */

import React from "react";
import { useFooterData } from "../hooks/useFooterData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { FooterTrustBadges } from "../components/FooterTrustBadges";
import { NavLink } from "../../nav/NavLink";
import { buildFooterNavColumns, hasAnySocialLink } from "../utils/footer-utils";
import { FooterSocial } from "../components/FooterSocial";

function FooterVariant1AccentRule() {
  return (
    <div
      className="h-px w-full shrink-0"
      style={{
        backgroundColor: "color-mix(in srgb, var(--accent) 30%, transparent)",
      }}
      aria-hidden
    />
  );
}

const footerV1ColumnLinkClass =
  "block w-full text-center text-sm text-[var(--text)] opacity-85 no-underline transition-colors hover:text-[var(--accent)] hover:opacity-100";

function footerV1NavGridClass(columnCount: number): string {
  if (columnCount <= 1) return "grid-cols-1";
  if (columnCount === 2) return "grid-cols-1 sm:grid-cols-2";
  if (columnCount === 3) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  if (columnCount === 4) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
  return "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5";
}

export function FooterVariant1({ siteData }: { siteData: any }) {
  const data = useFooterData(siteData);
  const pageMode = data.pageMode || "single";
  const styleVars = getSectionStyleVars(siteData.sectionTokens?.footer, {
    globalAccent:
      (siteData.primaryColor as string) || (siteData.secondaryColor as string),
  });
  const navColumns = buildFooterNavColumns(data.footerLinks);
  const columnCount =
    navColumns.length + (data.phoneNumber || data.email ? 1 : 0) + (data.businessAddress ? 1 : 0);

  return (
    <footer
      id="footer"
      className="w-full overflow-hidden bg-[var(--bg)] text-[var(--text)]"
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <div className="h-0.5 w-full bg-[var(--accent)]" aria-hidden />

      <div className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X} pt-8 pb-8 md:pt-10 md:pb-10`}>
        <div className="flex flex-col gap-8 md:gap-10">
          {hasAnySocialLink(data.socialLinks) ? (
            <div className="flex justify-center pb-2">
              <FooterSocial
                socialLinks={data.socialLinks}
                typography={data.typography}
                spacing={data.spacing}
              />
            </div>
          ) : null}

          <FooterVariant1AccentRule />

          {columnCount > 0 ? (
            <div
              className={`grid w-full gap-x-8 gap-y-8 sm:gap-x-10 lg:gap-x-10 xl:gap-x-14 ${footerV1NavGridClass(columnCount)}`}
            >
              {(data.phoneNumber || data.email) && (
                <div className="flex min-w-0 flex-col items-center text-center">
                  <h3 className="mb-3 w-full font-[family-name:var(--font-family)] text-base font-semibold text-[var(--text)] underline decoration-2 decoration-[var(--accent)] underline-offset-[6px]">
                    Contact
                  </h3>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm">
                    {data.phoneNumber ? (
                      <li>
                        <a
                          href={`tel:${String(data.phoneNumber).replace(/\s/g, "")}`}
                          className={footerV1ColumnLinkClass}
                        >
                          {data.phoneNumber}
                        </a>
                      </li>
                    ) : null}
                    {data.email ? (
                      <li>
                        <a href={`mailto:${data.email}`} className={footerV1ColumnLinkClass}>
                          {data.email}
                        </a>
                      </li>
                    ) : null}
                  </ul>
                </div>
              )}

              {data.businessAddress ? (
                <div className="flex min-w-0 flex-col items-center text-center">
                  <h3 className="mb-3 w-full font-[family-name:var(--font-family)] text-base font-semibold text-[var(--text)] underline decoration-2 decoration-[var(--accent)] underline-offset-[6px]">
                    {data.businessName}
                  </h3>
                  <p className="m-0 max-w-xs whitespace-pre-line text-sm leading-relaxed opacity-90">{data.businessAddress}</p>
                </div>
              ) : null}

              {navColumns.map((column, index) => (
                <div key={index} className="flex min-w-0 flex-col items-center text-center">
                  <h3 className="mb-3 w-full max-w-full font-[family-name:var(--font-family)] text-base font-semibold leading-snug text-[var(--text)] underline decoration-2 decoration-[var(--accent)] underline-offset-[6px]">
                    {column.title}
                  </h3>
                  <ul className="m-0 flex w-full list-none flex-col items-center gap-1.5 p-0">
                    {column.links.map((link: { label: string; href?: string }, linkIndex: number) => (
                      <li key={linkIndex} className="w-full">
                        {link.href?.startsWith("#") && pageMode === "single" ? (
                          <NavLink
                            to={link.href.slice(1)}
                            pageMode="single"
                            className={footerV1ColumnLinkClass}
                          >
                            {link.label}
                          </NavLink>
                        ) : (
                          <a href={link.href || "#"} className={footerV1ColumnLinkClass}>
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}

          {Array.isArray(siteData.footerBrandLogos) &&
          siteData.footerBrandLogos.length > 0 ? (
            <>
              <FooterVariant1AccentRule />
              <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-6 p-0 md:gap-8">
                {siteData.footerBrandLogos.map(
                  (logo: { imageUrl?: string; alt?: string; name?: string; link?: string }, index: number) => {
                    if (!logo?.imageUrl) return null;
                    const img = (
                      <img
                        src={logo.imageUrl}
                        alt={logo.alt || logo.name || "Accreditation"}
                        className="h-10 w-auto opacity-90 md:h-12"
                        loading="lazy"
                        decoding="async"
                      />
                    );
                    return (
                      <li key={`${logo.imageUrl}-${index}`}>
                        {logo.link ? (
                          <a href={logo.link} target="_blank" rel="noopener noreferrer">
                            {img}
                          </a>
                        ) : (
                          img
                        )}
                      </li>
                    );
                  }
                )}
              </ul>
            </>
          ) : null}

          {data.trustItems.length > 0 && (
            <>
              <FooterVariant1AccentRule />
              <div className="py-1">
                <FooterTrustBadges
                  trustItems={data.trustItems}
                  iconNames={{ trust: data.iconNames.trust }}
                  typography={data.typography}
                  spacing={data.spacing}
                  variant="horizontal"
                />
              </div>
            </>
          )}

          <FooterVariant1AccentRule />

          <div className="text-center">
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
