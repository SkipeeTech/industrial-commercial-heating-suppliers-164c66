/**
 * Smart navigation link component
 * Switches between anchor links (single-page) and router links (multi-page)
 * In single-page mode, active state follows scroll (scroll-spy) when ActiveSectionProvider is used.
 */

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useActiveSection } from "../../contexts/ActiveSectionContext";
import { scrollToSectionById } from "../../utils/scroll-to-section";

interface NavLinkProps {
  to: string;
  children: React.ReactNode;
  pageMode: "single" | "multi";
  className?: string;
  /** When link is active (e.g. current route), these classes are appended. Used by nav variant 1 for distinct active styling. */
  activeClassName?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export function NavLink({
  to,
  children,
  pageMode,
  className,
  activeClassName,
  style,
  onClick,
}: NavLinkProps) {
  const [isHovered, setIsHovered] = useState(false);
  const location = useLocation();
  const activeSectionId = useActiveSection();
  const anchorTarget = to.startsWith("/") ? to.substring(1) : to;

  // Determine if link is active: multi-page by pathname; single-page by scroll-spy (activeSectionId) or fallback to hash
  const isActive =
    pageMode === "multi"
      ? location.pathname === to
      : activeSectionId !== undefined
        ? activeSectionId === anchorTarget || (anchorTarget === "" && (activeSectionId === "hero" || activeSectionId === null))
        : (location.hash || "").replace("#", "") === (anchorTarget || "");

  // Base styles with transitions
  const baseLinkStyle: React.CSSProperties = {
    transition: "opacity 0.2s ease, color 0.2s ease",
    ...style,
  };

  // Active state styling (multi-page mode)
  const preserveColor = Boolean(style?.color);
  const activeStyle: React.CSSProperties = isActive
    ? {
        opacity: 1,
        color: preserveColor ? style!.color : "var(--accent)",
      }
    : {
        opacity: 0.7,
        color: style?.color || "var(--textMuted)",
      };

  // Hover state styling
  const hoverStyle: React.CSSProperties = isHovered
    ? {
        opacity: 1,
        color: preserveColor ? style!.color : isActive ? "var(--accent)" : "var(--text)",
      }
    : {};

  const resolvedClassName = [className, isActive && activeClassName].filter(Boolean).join(" ");
  const activeUsesOverride = Boolean(isActive && activeClassName);

  const combinedStyle = activeUsesOverride
    ? { ...baseLinkStyle, ...hoverStyle }
    : { ...baseLinkStyle, ...activeStyle, ...hoverStyle };

  if (pageMode === "multi") {
    // Use React Router Link for multi-page mode
    return (
      <Link
        to={to}
        className={resolvedClassName}
        style={combinedStyle}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {children}
      </Link>
    );
  }

  // Use anchor tag for single-page mode (anchor links)
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onClick) {
      onClick();
    }

    // Handle empty target (home) - scroll to top
    if (!anchorTarget || anchorTarget === "") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", window.location.pathname);
      return;
    }

    scrollToSectionById(anchorTarget);
  };

  return (
    <a
      href={`#${anchorTarget || ""}`}
      className={resolvedClassName}
      style={combinedStyle}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </a>
  );
}
