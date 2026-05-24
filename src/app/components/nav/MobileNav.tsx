import React, { useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "./NavLink";

interface MobileNavProps {
  links: Array<{ label: string; to: string }>;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  pageMode: "single" | "multi";
  typographyBody?: { size: string; weight?: number };
  spacingMd?: string;
  spacingLg?: string;
}

export function MobileNav({
  links,
  isOpen,
  onToggle,
  onClose,
  pageMode,
  typographyBody = { size: "16px", weight: 400 },
  spacingMd = "18px",
  spacingLg = "24px",
}: MobileNavProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <button
        onClick={onToggle}
        aria-label="Toggle menu"
        className="flex h-11 w-11 cursor-pointer items-center justify-center border-none bg-transparent p-0 text-[var(--text)]"
      >
        {isOpen ? (
          <X size={24} strokeWidth={2} />
        ) : (
          <Menu size={24} strokeWidth={2} />
        )}
      </button>

      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-[998] bg-black/50 animate-[fadeIn_0.2s_ease-out]"
          aria-hidden
        />
      )}

      <div
        className={`fixed top-0 right-0 z-[999] flex h-screen w-[min(320px,85vw)] flex-col overflow-y-auto bg-[var(--bg)] p-6 transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0 shadow-[var(--shadow-lg)]" : "translate-x-full"
        }`}
      >
        <div className="mb-6 flex justify-end">
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border-none bg-transparent text-[var(--text)]"
          >
            <X size={24} strokeWidth={2} />
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          {links.map((link) => (
            <div
              key={link.to}
              className="flex min-h-[44px] items-center rounded-[var(--radius-md)] px-6 py-2 transition-colors hover:bg-[var(--accent)]"
            >
              <NavLink
                to={link.to}
                pageMode={pageMode}
                onClick={onClose}
                className="w-full min-w-max shrink-0 text-[var(--text)] no-underline text-base font-normal"
              >
                {link.label}
              </NavLink>
            </div>
          ))}
        </nav>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
    </>
  );
}
