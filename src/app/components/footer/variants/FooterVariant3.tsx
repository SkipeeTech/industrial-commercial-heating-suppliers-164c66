/**
 * Footer Variant 3: Duda classic — logo, contact, hours, find us + legal bar.
 */

import React from "react";
import { ChevronUp, Trees } from "lucide-react";
import { useFooterData } from "../hooks/useFooterData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { formatBusinessHoursRows } from "../../../utils/business-hours";
import { isDudaClassicSite, resolveDudaNavChrome } from "../../../utils/duda-classic-chrome";

export function FooterVariant3({ siteData }: { siteData: any }) {
  const data = useFooterData(siteData);
  const isDudaClassic = isDudaClassicSite(siteData);
  const chrome = resolveDudaNavChrome(siteData.navChrome);
  const footerBg = isDudaClassic
    ? chrome.mainBarBackground
    : siteData.sectionTokens?.footer?.backgroundColor &&
        !/^#(?:f|e|d|c|b|a|fff)/i.test(
          String(siteData.sectionTokens.footer.backgroundColor).replace("#", "").slice(0, 2)
        )
      ? siteData.sectionTokens.footer.backgroundColor
      : chrome.mainBarBackground;
  const styleVars = getSectionStyleVars(
    {
      ...(siteData.sectionTokens?.footer || {}),
      backgroundColor: footerBg,
      textColor: "#ffffff",
    },
    {
      globalAccent:
        (siteData.primaryColor as string) || (siteData.secondaryColor as string),
    }
  );
  const hoursRows = formatBusinessHoursRows(siteData.businessHours);
  const legalLinks = data.legalLinks?.length
    ? data.legalLinks
    : [
        { label: "Terms of Use", href: "/terms-of-use" },
        { label: "Privacy & Cookie Policy", href: "/privacy-policy" },
        { label: "Trading Terms", href: "/trading-terms" },
      ];

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer id="footer" className="w-full text-white" style={styleVars}>
      <div className={`${CONTENT_PADDING_X} py-10 md:py-12`} style={{ backgroundColor: footerBg }}>
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-4 md:gap-8">
          <div className="flex items-start justify-center md:justify-start">
            {data.logoUrl ? (
              <img src={data.logoUrl} alt="" className="h-24 w-auto object-contain brightness-0 invert" />
            ) : (
              <Trees size={72} strokeWidth={1.25} className="text-white opacity-90" aria-hidden />
            )}
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide">Contact us</h3>
            <div className="space-y-2 text-sm leading-relaxed">
              {data.phoneNumber ? <p className="m-0">{data.phoneNumber}</p> : null}
              {data.email ? (
                <p className="m-0">
                  <a href={`mailto:${data.email}`} className="text-white underline">
                    {data.email}
                  </a>
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide">Business hours</h3>
            <div className="space-y-3 text-sm">
              {hoursRows.map((row) => (
                <div key={`${row.label}-${row.value}`} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                  {row.label ? (
                    <span className="whitespace-nowrap opacity-90">{row.label}</span>
                  ) : (
                    <span />
                  )}
                  <span className="text-right leading-snug">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide">Find us</h3>
            {data.businessAddress ? (
              <p className="m-0 whitespace-pre-line text-sm leading-relaxed">{data.businessAddress}</p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="relative bg-[#222222] px-4 py-4 text-center text-xs text-white/90">
        <div className="mx-auto flex max-w-[900px] flex-wrap items-center justify-center gap-x-3 gap-y-2">
          {legalLinks.map((link, i) => (
            <React.Fragment key={link.label}>
              {i > 0 ? <span className="opacity-50">|</span> : null}
              <a href={link.href || "#"} className="text-white no-underline hover:underline">
                {link.label}
              </a>
            </React.Fragment>
          ))}
        </div>
        {data.copyrightText ? (
          <p className="mx-auto mt-3 max-w-3xl text-[11px] leading-relaxed opacity-80">
            {data.copyrightText}
          </p>
        ) : null}
        <button
          type="button"
          onClick={scrollTop}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center border border-white/30 bg-black text-white"
          aria-label="Back to top"
        >
          <ChevronUp size={18} />
        </button>
      </div>
    </footer>
  );
}
