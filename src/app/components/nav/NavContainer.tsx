import React from "react";

interface NavContainerProps {
  siteData: any;
  children: React.ReactNode;
  compact?: boolean;
}

export function NavContainer({
  siteData: _siteData,
  children,
  compact = false,
}: NavContainerProps) {
  const paddingClass = compact
    ? "py-[calc(0.5rem*var(--nav-scale))] md:py-[calc(0.5rem*var(--nav-scale))]"
    : "py-[calc(0.5rem*var(--nav-scale))] md:py-[calc(0.75rem*var(--nav-scale))] lg:py-[calc(1rem*var(--nav-scale))]";

  return (
    <div
      className={`
        flex h-full min-h-0 w-full items-center justify-between
        motion-reduce:transition-none
        pl-0 pr-4 sm:pr-6 lg:pr-8
        ${paddingClass}
      `}
    >
      {children}
    </div>
  );
}