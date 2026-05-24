/**
 * VARIANT 0: Traditional — FIXED
 * Updates:
 *  1. Logo pushed fully left on desktop
 *  2. Mobile logo perfectly centered
 *  3. Removed centered/max-width navbar behavior
 *  4. Added negative desktop margin to logo
 *  5. Removed container horizontal padding effect
 */

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { useNavData } from "../hooks/useNavData";
import { NavLink } from "../NavLink";
import { getFullNavLinksFromSiteData } from "../utils/nav-utils";
import {
  getContactDropdownConfig,
  getServicesDropdownConfig,
  getShowroomsDropdownConfig,
  isNavDropdownTrigger,
} from "../utils/nav-dropdowns";
import { ServicesDropdown } from "../ServicesDropdown";
import { NavLogo } from "../components/NavLogo";
import { NavDesktopActionsColumn } from "../components/NavDesktopActionsColumn";
import { ThemeToggle } from "../components/ThemeToggle";
import { useBookingData } from "../../booking/hooks/useBookingData";
import { handleCtaAction } from "../../../utils/cta-handler";
import type { NavVariantProps } from "../types";
import { NAV_CTA_TEXT_CLASS, NAV_LINK_TEXT_CLASS, NAV_LOGO_DIMS } from "../constants";
import { useNavCompactTransition } from "../nav-compact-transition";
import { getSectionStyleVars } from "../../../utils/section-tokens";

export function NavVariant0({ siteData, Button }: NavVariantProps) {
  const navData = useNavData(siteData);
  const navigate = useNavigate();
  const bookingData = useBookingData(siteData);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    isScrolled: scrolled,
    navRuntimeScaledPx,
    headerCompactStyle,
    logoWrapperStyle,
  } = useNavCompactTransition();

  const navSectionTokens = siteData.sectionTokens?.nav || {};

  const navStyleVars = getSectionStyleVars(navSectionTokens, {
    globalAccent:
      (siteData.primaryColor as string) || (siteData.secondaryColor as string),
  });

  const handleCTAClick = () => {
    const cta = navData.navCta ?? { label: navData.cta1 };

    handleCtaAction({
      siteData,
      cta,
      navigate,
      isBookingEnabled: bookingData.isEnabled,
    });
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navLinks = getFullNavLinksFromSiteData(siteData);

  const hasNavLinks = navLinks.length > 0;
  const useTwoRowNav = navLinks.length > 5;

  const servicesDropdownConfig = getServicesDropdownConfig(siteData);
  const showroomsDropdownConfig = getShowroomsDropdownConfig(siteData);
  const contactDropdownConfig = getContactDropdownConfig(siteData);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => document.body.classList.remove("overflow-hidden");
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        closeMobileMenu();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen]);

  const linkClasses =
    (useTwoRowNav
      ? "block shrink whitespace-nowrap px-0.5 "
      : "block min-w-0 max-w-[7.5rem] shrink truncate overflow-hidden text-ellipsis whitespace-nowrap ") +
    "no-underline transition-colors [font-family:var(--font-family)] " +
    NAV_LINK_TEXT_CLASS;
  const linkBase = "text-[var(--text)] opacity-90 hover:text-[var(--text)]";

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 w-full
        bg-[var(--bg)]
        border-b-2 motion-reduce:transition-none
        ${
          scrolled
            ? "border-[var(--accent)] shadow-md"
            : "border-[var(--accent)]/40 shadow-none"
        }
      `}
      style={{
        ...navStyleVars,
        ...headerCompactStyle,
      }}
    >
      <div className="flex h-full min-h-0 w-full items-center justify-between py-[calc(0.5rem*var(--nav-scale))] pl-0 pr-4 sm:pr-6 md:py-[calc(0.75rem*var(--nav-scale))] lg:py-[calc(1rem*var(--nav-scale))] lg:pr-8">
        <div className="relative flex w-full items-center justify-between">

          {/* LEFT SIDE */}
          <div className="z-10 flex items-center">

            {/* Mobile hamburger */}
            <div className="flex w-[44px] items-center justify-start md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                className="flex h-[calc(2.75rem*var(--nav-scale))] w-[calc(2.75rem*var(--nav-scale))] shrink-0 items-center justify-center rounded-md border-0 bg-transparent p-2 text-[var(--text)] opacity-90 transition-colors hover:bg-[var(--stroke)]/40 hover:text-[var(--text)]"
              >
                {mobileMenuOpen ? (
                  <X size={navRuntimeScaledPx(24)} strokeWidth={2} />
                ) : (
                  <Menu size={navRuntimeScaledPx(24)} strokeWidth={2} />
                )}
              </button>
            </div>

            {/* Desktop logo */}
            <div className="hidden md:flex min-w-0 flex-none md:mr-4 md:pl-4 lg:pl-6">
              <a
                href={navData.homePath}
                className="block shrink-0 no-underline"
              >
                {navData.logoUrl ? (
                  <NavLogo
                    logoUrl={navData.logoUrl}
                    businessName={navData.businessName}
                    BadgeIcon={navData.iconNames.badge}
                    {...NAV_LOGO_DIMS}
                    wrapperStyle={logoWrapperStyle("left center")}
                    showBackground={false}
                  />
                ) : (
                  <span className="text-[calc(1.125rem*var(--nav-scale))] font-bold text-[var(--text)] md:text-[calc(1.5rem*var(--nav-scale))] [font-family:var(--font-family)]">
                    {navData.businessName}
                  </span>
                )}
              </a>
            </div>

            {/* Desktop nav */}
            {hasNavLinks ? (
              <nav
                className="pointer-events-none absolute left-1/2 top-1/2 hidden min-w-0 -translate-x-1/2 -translate-y-1/2 justify-center md:flex"
                aria-label="Primary"
              >
                <div
                  className={`pointer-events-auto flex min-w-0 items-center justify-center gap-x-2 py-0.5 sm:gap-x-2.5 md:gap-x-3 ${
                    useTwoRowNav
                      ? "max-w-[min(92vw,820px)] flex-wrap gap-y-1"
                      : "max-w-[min(56vw,640px)] flex-nowrap overflow-hidden"
                  }`}
                >
                  {navLinks.map((link) => {
                    if (isNavDropdownTrigger(link.label, servicesDropdownConfig)) {
                      return (
                        <ServicesDropdown
                          key={link.to}
                          triggerLink={link}
                          items={servicesDropdownConfig!.items}
                          pageMode={navData.pageMode}
                          align="center"
                          triggerClassName={`${linkClasses} ${linkBase}`}
                        />
                      );
                    }

                    if (isNavDropdownTrigger(link.label, showroomsDropdownConfig)) {
                      return (
                        <ServicesDropdown
                          key={link.to}
                          triggerLink={link}
                          items={showroomsDropdownConfig!.items}
                          pageMode={navData.pageMode}
                          align="center"
                          triggerClassName={`${linkClasses} ${linkBase}`}
                        />
                      );
                    }

                    if (isNavDropdownTrigger(link.label, contactDropdownConfig)) {
                      return (
                        <ServicesDropdown
                          key={link.to}
                          triggerLink={link}
                          items={contactDropdownConfig!.items}
                          pageMode={navData.pageMode}
                          align="center"
                          triggerClassName={`${linkClasses} ${linkBase}`}
                        />
                      );
                    }

                    return (
                      <NavLink
                        key={link.to}
                        to={link.to}
                        pageMode={navData.pageMode}
                        className={`${linkClasses} ${linkBase}`}
                      >
                        {link.label}
                      </NavLink>
                    );
                  })}
                </div>
              </nav>
            ) : null}
          </div>

          {/* MOBILE CENTERED LOGO */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 md:hidden">
            <a
              href={navData.homePath}
              className="pointer-events-auto block shrink-0 no-underline"
            >
              {navData.logoUrl ? (
                <NavLogo
                  logoUrl={navData.logoUrl}
                  businessName={navData.businessName}
                  BadgeIcon={navData.iconNames.badge}
                  {...NAV_LOGO_DIMS}
                  wrapperStyle={logoWrapperStyle("center")}
                  showBackground={false}
                />
              ) : (
                <span className="text-[calc(1.125rem*var(--nav-scale))] font-bold text-[var(--text)] [font-family:var(--font-family)]">
                  {navData.businessName}
                </span>
              )}
            </a>
          </div>

          {/* RIGHT SIDE */}
          <div className="z-10 flex items-center">

            {/* Mobile spacer */}
            <div className="w-[44px] md:hidden" aria-hidden />

            {/* Desktop actions */}
            <div className="hidden md:flex">
              <NavDesktopActionsColumn
                siteData={siteData}
                Button={Button}
                onCtaClick={handleCTAClick}
                ctaLabel={navData.cta1}
                phoneNumber={navData.phoneNumber}
                phoneNumbers={navData.phoneNumbers}
                navScaledPx={navRuntimeScaledPx}
                innerLayout="row"
                ctaButtonClassName={`!px-[calc(0.75rem*var(--nav-scale)/1.3)] !py-[calc(0.5rem*var(--nav-scale)/1.3)] ${NAV_CTA_TEXT_CLASS} !leading-tight shadow-md`}
                phoneLinkClassName="flex items-center gap-1.5 px-2 py-1 font-[family-name:var(--font-family)] text-[calc(0.78rem*var(--nav-scale))] font-semibold leading-tight text-[var(--text)] no-underline underline-offset-2 hover:underline transition-opacity hover:opacity-90 md:px-2.5 md:py-1.5"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      <div
        role="presentation"
        onClick={closeMobileMenu}
        className={`fixed inset-0 z-[9998] bg-black/50 transition-opacity duration-200 ease-out md:hidden ${
          mobileMenuOpen
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileMenuOpen}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 left-0 z-[9999] flex h-full w-[min(300px,88vw)] flex-col min-h-0 bg-[var(--bg)] shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-between border-b border-[var(--stroke)] px-5 py-4">
            <span className="font-[family-name:var(--font-family)] text-sm font-semibold uppercase tracking-wider text-[var(--text)] opacity-70">
              Menu
            </span>

            <button
              onClick={closeMobileMenu}
              aria-label="Close menu"
              className="-mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-0 bg-transparent text-[var(--text)] transition-colors hover:bg-[var(--stroke)] active:opacity-70"
            >
              <X size={22} strokeWidth={2} />
            </button>
          </div>

          <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
            <div className="flex flex-col">
              {navLinks.map((link) => {
                const subItems = isNavDropdownTrigger(link.label, servicesDropdownConfig)
                  ? servicesDropdownConfig!.items.filter((i) => i.href !== link.to)
                  : isNavDropdownTrigger(link.label, showroomsDropdownConfig)
                    ? showroomsDropdownConfig!.items.filter((i) => i.href !== link.to)
                  : isNavDropdownTrigger(link.label, contactDropdownConfig)
                    ? contactDropdownConfig!.items.filter((i) => i.href !== link.to)
                    : [];
                return (
                  <React.Fragment key={link.to}>
                    <NavLink
                      to={link.to}
                      pageMode={navData.pageMode}
                      onClick={closeMobileMenu}
                      className="flex min-h-[44px] items-center rounded-lg px-4 py-3 text-[15px] font-medium text-[var(--text)] no-underline transition-colors hover:bg-[var(--stroke)]/50 active:bg-[var(--stroke)] [font-family:var(--font-family)]"
                    >
                      {link.label}
                    </NavLink>
                    {subItems.map((sub) => (
                      <NavLink
                        key={sub.href}
                        to={sub.href}
                        pageMode={navData.pageMode}
                        onClick={closeMobileMenu}
                        className="flex min-h-[44px] items-center rounded-lg py-3 pl-8 pr-4 text-[14px] font-medium text-[var(--text)] opacity-90 no-underline transition-colors hover:bg-[var(--stroke)]/50 [font-family:var(--font-family)]"
                      >
                        {sub.label}
                      </NavLink>
                    ))}
                  </React.Fragment>
                );
              })}
            </div>
          </nav>

          <div className="shrink-0 space-y-2 border-t border-[var(--stroke)] px-4 py-4">
            {(navData.phoneNumbers.length > 0
              ? navData.phoneNumbers
              : navData.phoneNumber
                ? [navData.phoneNumber]
                : []
            ).map((num) => (
              <a
                key={num}
                href={`tel:${num.replace(/\s/g, "")}`}
                onClick={closeMobileMenu}
                className="flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-3 font-[family-name:var(--font-family)] text-[15px] font-medium text-[var(--text)] no-underline transition-colors hover:bg-[var(--stroke)]/50"
              >
                <Phone size={18} strokeWidth={2} />
                {num}
              </a>
            ))}

            {siteData.showThemeSwitch && (
              <div className="border-t border-[var(--stroke)] pt-4">
                <ThemeToggle />
              </div>
            )}

            <Button
              variant="primary"
              size="sm"
              className="w-full"
              style={{
                borderRadius: "0.5rem",
                padding: "14px 24px",
                minHeight: 48,
              }}
              onClick={() => {
                closeMobileMenu();
                handleCTAClick();
              }}
            >
              {navData.cta1}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}