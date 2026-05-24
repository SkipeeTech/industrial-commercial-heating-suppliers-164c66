/**
 * Utility functions for footer components
 */

export type FooterLinkGroupKey =
  | "pages"
  | "services"
  | "company"
  | "areas"
  | "contact"
  | "legal";

/** Column order matches CMS `FooterLinksField` groups */
export const FOOTER_LINK_COLUMN_DEFS: readonly {
  key: FooterLinkGroupKey;
  title: string;
}[] = [
  { key: "pages", title: "Pages" },
  { key: "services", title: "Services" },
  { key: "company", title: "Company" },
  { key: "areas", title: "Areas" },
  { key: "contact", title: "Contact" },
  { key: "legal", title: "Legal" },
] as const;

/** Max links rendered per column (layout guardrail) */
export const FOOTER_LINKS_PER_COLUMN = 6;

/** Flat inline footer: cap at full grid capacity (columns × links per column) */
export const FOOTER_INLINE_LINKS_MAX =
  FOOTER_LINK_COLUMN_DEFS.length * FOOTER_LINKS_PER_COLUMN;

type FooterLinkRow = { label: string; href?: string };

export function buildFooterNavColumns(
  footerLinks:
    | Partial<Record<FooterLinkGroupKey, FooterLinkRow[] | undefined>>
    | undefined
): { title: string; links: FooterLinkRow[] }[] {
  return FOOTER_LINK_COLUMN_DEFS.map(({ key, title }) => {
    const list = footerLinks?.[key];
    return list?.length
      ? { title, links: list.slice(0, FOOTER_LINKS_PER_COLUMN) }
      : null;
  }).filter(Boolean) as { title: string; links: FooterLinkRow[] }[];
}

export function flattenFooterLinksForInline(
  footerLinks:
    | Partial<Record<FooterLinkGroupKey, FooterLinkRow[] | undefined>>
    | undefined
): FooterLinkRow[] {
  const columns = buildFooterNavColumns(footerLinks);
  return columns.flatMap((c) => c.links).slice(0, FOOTER_INLINE_LINKS_MAX);
}

export function getDefaultFooterLinks() {
  return {
    services: [
      { label: 'Our Services', href: '#services' },
      { label: 'Service Areas', href: '#areas' },
      { label: 'Get Quote', href: '#contact' },
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Our Team', href: '#team' },
      { label: 'Careers', href: '#careers' },
      { label: 'Press', href: '#press' },
    ],
    areas: [
      { label: 'Service Area 1', href: '#area1' },
      { label: 'Service Area 2', href: '#area2' },
      { label: 'Service Area 3', href: '#area3' },
    ],
    contact: [
      { label: 'Contact Us', href: '#contact' },
      { label: 'Get Quote', href: '#quote' },
      { label: 'Emergency Service', href: '#emergency' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  };
}

export function getDefaultSocialLinks() {
  return {
    facebook: '#',
    instagram: '#',
    linkedin: '#',
    twitter: '#',
  };
}

/** True when at least one social field has a non-empty URL (after trim). */
export function hasAnySocialLink(
  links:
    | Partial<
        Record<
          'facebook' | 'instagram' | 'linkedin' | 'twitter' | 'youtube' | 'tiktok',
          string | undefined
        >
      >
    | undefined,
): boolean {
  if (!links) return false;
  return Object.values(links).some(
    (v) => typeof v === 'string' && v.trim().length > 0,
  );
}

export function getTelUrl(phone?: string): string {
  if (!phone) return "#";
  const digits = phone.replace(/\D/g, "");
  const prefix = phone.includes("+") ? "+" : "";
  return `tel:${prefix}${digits}`;
}

export function formatPhoneNumber(phone?: string): string {
  if (!phone) return '';
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, '');
  // Format as (XXX) XXX-XXXX for US numbers, or keep original format
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return phone;
}

export function getDefaultCopyrightText(businessName: string, year?: number): string {
  const currentYear = year || new Date().getFullYear();
  return `© ${currentYear} ${businessName}. All rights reserved.`;
}

export function getStyleConfig(styleFamily: string) {
  const configs: Record<string, any> = {
    'luxury-editorial': {
      textColor: 'var(--text)',
      mutedColor: 'var(--textMuted)',
      bgColor: 'var(--bg)',
      borderColor: 'var(--accent)',
    },
    'rugged-industrial': {
      textColor: 'var(--text)',
      mutedColor: 'var(--textMuted)',
      bgColor: 'var(--surface)',
      borderColor: 'var(--stroke)',
    },
  };
  return configs[styleFamily] || {
    textColor: 'var(--text)',
    mutedColor: 'var(--textMuted)',
    bgColor: 'var(--surface)',
    borderColor: 'var(--stroke)',
  };
}

