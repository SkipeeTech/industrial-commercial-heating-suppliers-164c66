export type TypographyScalePreset = "compact" | "balanced" | "large";

export interface TypographyRoleBaseConfig {
  preset?: TypographyScalePreset;
  h1DesktopPx?: number;
  subheaderDesktopPx?: number;
  navLinkDesktopPx?: number;
  footerLinkDesktopPx?: number;
}

export interface TypographyRoleSizes {
  h1: { mobile: number; tablet: number; desktop: number };
  subheader: { mobile: number; tablet: number; desktop: number };
  navLink: { mobile: number; tablet: number; desktop: number };
  footerLink: { mobile: number; tablet: number; desktop: number };
}

const ROLE_LIMITS = {
  h1: { min: 28, max: 72, defaultDesktop: 56 },
  subheader: { min: 14, max: 36, defaultDesktop: 24 },
  navLink: { min: 12, max: 22, defaultDesktop: 14 },
  footerLink: { min: 12, max: 22, defaultDesktop: 16 },
} as const;

const PRESET_FACTORS: Record<
  TypographyScalePreset,
  { tablet: number; mobile: number }
> = {
  compact: { tablet: 0.84, mobile: 0.72 },
  balanced: { tablet: 0.88, mobile: 0.76 },
  large: { tablet: 0.92, mobile: 0.82 },
};

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function toFiniteNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

function roleDesktop(
  role: keyof typeof ROLE_LIMITS,
  value: unknown
): number {
  const limits = ROLE_LIMITS[role];
  const numeric = toFiniteNumber(value);
  return clamp(
    numeric ?? limits.defaultDesktop,
    limits.min,
    limits.max
  );
}

function roleDerived(
  desktop: number,
  role: keyof typeof ROLE_LIMITS,
  factor: number
): number {
  const limits = ROLE_LIMITS[role];
  return clamp(Math.round(desktop * factor), limits.min, limits.max);
}

export function deriveTypographyRoleSizes(
  config?: TypographyRoleBaseConfig
): TypographyRoleSizes {
  const preset: TypographyScalePreset =
    config?.preset === "compact" || config?.preset === "large"
      ? config.preset
      : "balanced";
  const factors = PRESET_FACTORS[preset];

  const h1Desktop = roleDesktop("h1", config?.h1DesktopPx);
  const subheaderDesktopRaw = roleDesktop("subheader", config?.subheaderDesktopPx);
  const navDesktopRaw = roleDesktop("navLink", config?.navLinkDesktopPx);
  const footerDesktopRaw = roleDesktop("footerLink", config?.footerLinkDesktopPx);

  const subheaderDesktop = Math.min(subheaderDesktopRaw, h1Desktop - 4);
  const navDesktop = Math.min(navDesktopRaw, subheaderDesktop - 1);
  const footerDesktop = Math.min(footerDesktopRaw, subheaderDesktop - 1);

  return {
    h1: {
      mobile: roleDerived(h1Desktop, "h1", factors.mobile),
      tablet: roleDerived(h1Desktop, "h1", factors.tablet),
      desktop: h1Desktop,
    },
    subheader: {
      mobile: roleDerived(subheaderDesktop, "subheader", factors.mobile),
      tablet: roleDerived(subheaderDesktop, "subheader", factors.tablet),
      desktop: subheaderDesktop,
    },
    navLink: {
      mobile: roleDerived(navDesktop, "navLink", factors.mobile),
      tablet: roleDerived(navDesktop, "navLink", factors.tablet),
      desktop: navDesktop,
    },
    footerLink: {
      mobile: roleDerived(footerDesktop, "footerLink", factors.mobile),
      tablet: roleDerived(footerDesktop, "footerLink", factors.tablet),
      desktop: footerDesktop,
    },
  };
}
