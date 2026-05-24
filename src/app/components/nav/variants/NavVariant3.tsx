/**
 * Duda classic nav: two-tone green utility bar + pipe-separated links.
 */

import React, { useState, useEffect } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useNavData } from "../hooks/useNavData";
import { NavLink } from "../NavLink";
import { NavLogo } from "../components/NavLogo";
import { getFullNavLinksFromSiteData } from "../utils/nav-utils";
import {
  getContactDropdownConfig,
  getServicesDropdownConfig,
  getShowroomsDropdownConfig,
  isNavDropdownTrigger,
} from "../utils/nav-dropdowns";
import { ServicesDropdown } from "../ServicesDropdown";
import type { NavVariantProps } from "../types";
import { isDudaClassicSite, resolveDudaNavChrome } from "../../../utils/duda-classic-chrome";

const NAV_LINK_CLASS =
  "whitespace-nowrap px-1 text-[11px] font-bold uppercase tracking-wide no-underline transition-opacity hover:opacity-100 sm:text-xs md:text-[13px]";

export function NavVariant3({ siteData }: NavVariantProps) {
  const navData = useNavData(siteData);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDudaClassic = isDudaClassicSite(siteData);

  const chrome = resolveDudaNavChrome(siteData.navChrome);
  const topBarBg = chrome.topBarBackground;
  const mainBarBg = chrome.mainBarBackground;
  const textColor = chrome.textColor;

  const email =
    String(siteData.email || (siteData.businessDetails as { email?: string })?.email || "").trim();
  const phone = navData.phoneNumber;
  const navLinks = getFullNavLinksFromSiteData(siteData);
  const servicesDropdownConfig = getServicesDropdownConfig(siteData);
  const showroomsDropdownConfig = getShowroomsDropdownConfig(siteData);
  const contactDropdownConfig = getContactDropdownConfig(siteData);
  const headerOverContent = siteData.navHeaderOverContent === true;

  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", mobileMenuOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [mobileMenuOpen]);

  const linkClass = `${NAV_LINK_CLASS} opacity-100`;
  const activeLinkClass = "!text-white opacity-100";
  const navLinkStyle = { color: textColor };

  const renderLink = (link: { label: string; to: string }, withDivider: boolean) => {
    const trigger =
      isNavDropdownTrigger(link.label, servicesDropdownConfig)
        ? servicesDropdownConfig
        : isNavDropdownTrigger(link.label, showroomsDropdownConfig)
          ? showroomsDropdownConfig
        : isNavDropdownTrigger(link.label, contactDropdownConfig)
          ? contactDropdownConfig
          : null;

    const node = trigger ? (
      <ServicesDropdown
        key={link.to}
        triggerLink={link}
        items={trigger.items}
        pageMode={navData.pageMode}
        align="center"
        triggerClassName={`${linkClass} inline-flex items-center gap-0.5`}
        triggerActiveClassName={activeLinkClass}
        triggerStyle={navLinkStyle}
      />
    ) : (
      <NavLink
        key={link.to}
        to={link.to}
        pageMode={navData.pageMode}
        className={linkClass}
        activeClassName={activeLinkClass}
        style={navLinkStyle}
      >
        {link.label}
      </NavLink>
    );

    return (
      <React.Fragment key={link.to}>
        {withDivider ? (
          <span
            className="select-none px-0.5 opacity-50"
            style={{ color: textColor }}
            aria-hidden
          >
            |
          </span>
        ) : null}
        {node}
      </React.Fragment>
    );
  };

  return (
    <header
      className="fixed left-0 right-0 top-0 z-50 w-full shadow-md"
      style={{ color: textColor, backgroundColor: isDudaClassic ? mainBarBg : undefined }}
    >
      {(phone || email || navData.logoUrl) && (
        <div
          className={isDudaClassic ? "block" : "hidden md:block"}
          style={{ backgroundColor: topBarBg }}
        >
          <div
            className={`mx-auto flex max-w-[1200px] flex-col gap-1 px-3 py-2 text-xs sm:px-4 sm:py-2 sm:text-sm ${
              isDudaClassic
                ? "md:flex-row md:items-center md:justify-between md:gap-8"
                : "flex-row items-center justify-center gap-8"
            }`}
          >
            {navData.logoUrl ? (
              <NavLink
                to="/"
                pageMode={navData.pageMode}
                className="hidden shrink-0 no-underline md:flex"
                style={{ color: textColor }}
              >
                <NavLogo
                  logoUrl={navData.logoUrl}
                  businessName={navData.businessName}
                  BadgeIcon={navData.iconNames.badge}
                  size={36}
                  containerHeight={44}
                  imageWidth={160}
                />
              </NavLink>
            ) : null}
            <div
              className={`flex flex-col gap-1 ${
                isDudaClassic
                  ? "md:flex-1 md:flex-row md:items-center md:justify-center md:gap-8"
                  : "flex-row items-center justify-center gap-8"
              }`}
            >
            {phone ? (
              <p className="m-0 shrink-0 whitespace-nowrap">
                <span className="opacity-80">Telephone:</span>{" "}
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="no-underline hover:underline"
                  style={{ color: textColor }}
                >
                  {phone}
                </a>
              </p>
            ) : null}
            {email ? (
              <p className="m-0 min-w-0 max-md:hidden md:block">
                <span className="opacity-80">Email:</span>{" "}
                <a
                  href={`mailto:${email}`}
                  className="break-all no-underline hover:underline md:break-normal"
                  style={{ color: textColor }}
                >
                  {email}
                </a>
              </p>
            ) : null}
            </div>
          </div>
        </div>
      )}

      {headerOverContent && isDudaClassic ? (
        <div className="hidden h-2 bg-transparent md:block" aria-hidden />
      ) : null}

      <div
        className={`flex items-center justify-between gap-2 px-3 py-2.5 md:justify-center md:px-6 md:py-3.5 ${
          isDudaClassic ? "border-t border-white/10 md:border-0" : ""
        }`}
        style={{ backgroundColor: mainBarBg }}
      >
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-0 bg-transparent md:hidden"
          style={{ color: textColor }}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen((o) => !o)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <NavLink
          to="/"
          pageMode={navData.pageMode}
          className="flex min-w-0 flex-1 items-center justify-center gap-2 no-underline md:hidden"
          style={{ color: textColor }}
          onClick={closeMobileMenu}
        >
          {navData.logoUrl ? (
            <NavLogo
              logoUrl={navData.logoUrl}
              businessName={navData.businessName}
              BadgeIcon={navData.iconNames.badge}
              size={28}
              containerHeight={32}
              imageWidth={120}
            />
          ) : (
            <span className="truncate text-center text-xs font-bold uppercase tracking-wide">
              {navData.businessName}
            </span>
          )}
        </NavLink>

        {navLinks.length > 0 ? (
          <nav
            className="hidden max-w-[1100px] flex-nowrap items-center justify-center md:flex"
            aria-label="Primary"
          >
            {navLinks.map((link, i) => renderLink(link, i > 0))}
          </nav>
        ) : null}

        {phone ? (
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center no-underline md:hidden"
            style={{ color: textColor }}
            aria-label={`Call ${phone}`}
          >
            <Phone size={20} />
          </a>
        ) : (
          <div className="w-10 shrink-0 md:hidden" aria-hidden />
        )}
      </div>

      <div
        className={`fixed inset-0 z-[9998] bg-black/50 transition-opacity md:hidden ${
          mobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeMobileMenu}
        aria-hidden={!mobileMenuOpen}
      />
      <div
        className={`fixed left-0 top-0 z-[9999] flex h-full w-[min(300px,88vw)] flex-col shadow-2xl transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ backgroundColor: mainBarBg, color: textColor }}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="flex items-center justify-between border-b px-4 py-4"
          style={{ borderColor: "rgba(255,255,255,0.15)" }}
        >
          <span className="text-sm font-semibold uppercase tracking-wider opacity-80">Menu</span>
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="border-0 bg-transparent p-2"
            style={{ color: textColor }}
          >
            <X size={22} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {navLinks.map((link) => {
            const subItems = isNavDropdownTrigger(link.label, servicesDropdownConfig)
              ? servicesDropdownConfig!.items
              : isNavDropdownTrigger(link.label, showroomsDropdownConfig)
                ? showroomsDropdownConfig!.items
              : isNavDropdownTrigger(link.label, contactDropdownConfig)
                ? contactDropdownConfig!.items
                : [];
            return (
              <React.Fragment key={link.to}>
                <NavLink
                  to={link.to}
                  pageMode={navData.pageMode}
                  onClick={closeMobileMenu}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-semibold uppercase tracking-wide no-underline hover:bg-white/10"
                  activeClassName={activeLinkClass}
                  style={{ color: textColor }}
                >
                  {link.label}
                  {subItems.length > 0 ? (
                    <ChevronDown size={16} className="ml-1 opacity-70" />
                  ) : null}
                </NavLink>
                {subItems.map((sub) => (
                  <NavLink
                    key={sub.href}
                    to={sub.href}
                    pageMode={navData.pageMode}
                    onClick={closeMobileMenu}
                    className="flex min-h-[40px] items-center rounded-lg py-2 pl-8 pr-3 text-sm opacity-90 no-underline hover:bg-white/10"
                    style={{ color: textColor }}
                  >
                    {sub.label}
                  </NavLink>
                ))}
              </React.Fragment>
            );
          })}
        </nav>
        {(phone || email) && (
          <div
            className="space-y-2 border-t px-4 py-4"
            style={{ borderColor: "rgba(255,255,255,0.15)" }}
          >
            {phone ? (
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 no-underline"
                style={{ color: textColor }}
              >
                <Phone size={18} /> {phone}
              </a>
            ) : null}
            {email ? (
              <a
                href={`mailto:${email}`}
                className="block truncate no-underline"
                style={{ color: textColor }}
              >
                {email}
              </a>
            ) : null}
          </div>
        )}
      </div>
    </header>
  );
}
