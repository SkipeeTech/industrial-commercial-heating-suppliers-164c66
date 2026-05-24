import type { StyleFamily } from "@/app/types/variant-config";

/**
 * Generates gradient colors for image placeholders based on industry and style
 * This is template-specific styling logic
 */
export function getIndustryImageColors(
  keyword: string,
  styleFamily: StyleFamily
) {
  const k = keyword.toLowerCase();

  // Plumbing - blues, water tones
  if (k.includes("plumb") || k.includes("pipe") || k.includes("water")) {
    return {
      hero: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
      about: "linear-gradient(135deg, #0c4a6e 0%, #0ea5e9 100%)",
      service: "#dbeafe",
      contact: "linear-gradient(135deg, #1e40af 0%, #60a5fa 100%)",
    };
  }

  // Electrical - yellows, energy tones
  if (k.includes("electric") || k.includes("solar") || k.includes("wire")) {
    return {
      hero: "linear-gradient(135deg, #854d0e 0%, #fbbf24 100%)",
      about: "linear-gradient(135deg, #713f12 0%, #fb923c 100%)",
      service: "#fef3c7",
      contact: "linear-gradient(135deg, #92400e 0%, #fbbf24 100%)",
    };
  }

  // Cleaning - fresh greens/blues
  if (k.includes("clean") || k.includes("maid")) {
    return {
      hero: "linear-gradient(135deg, #065f46 0%, #10b981 100%)",
      about: "linear-gradient(135deg, #047857 0%, #34d399 100%)",
      service: "#d1fae5",
      contact: "linear-gradient(135deg, #059669 0%, #6ee7b7 100%)",
    };
  }

  // Construction - earth tones, industrial
  if (k.includes("construct") || k.includes("remodel") || k.includes("roof")) {
    return {
      hero: "linear-gradient(135deg, #78350f 0%, #d97706 100%)",
      about: "linear-gradient(135deg, #92400e 0%, #f59e0b 100%)",
      service: "#fed7aa",
      contact: "linear-gradient(135deg, #9a3412 0%, #fb923c 100%)",
    };
  }

  // Auto detailing - sleek grays, metallics
  if (k.includes("detail") || k.includes("auto") || k.includes("car")) {
    return {
      hero: "linear-gradient(135deg, #1f2937 0%, #6b7280 100%)",
      about: "linear-gradient(135deg, #374151 0%, #9ca3af 100%)",
      service: "#f3f4f6",
      contact: "linear-gradient(135deg, #111827 0%, #4b5563 100%)",
    };
  }

  // Landscape - natural greens
  if (k.includes("landscape") || k.includes("lawn") || k.includes("garden")) {
    return {
      hero: "linear-gradient(135deg, #14532d 0%, #22c55e 100%)",
      about: "linear-gradient(135deg, #15803d 0%, #4ade80 100%)",
      service: "#dcfce7",
      contact: "linear-gradient(135deg, #166534 0%, #86efac 100%)",
    };
  }

  // Default - adapt to style family
  if (styleFamily === "luxury-editorial") {
    return {
      hero: "linear-gradient(135deg, #1a1a1a 0%, #404040 100%)",
      about: "linear-gradient(135deg, #262626 0%, #525252 100%)",
      service: "#f5f5f5",
      contact: "linear-gradient(135deg, #0a0a0a 0%, #333333 100%)",
    };
  }

  return {
    hero: "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)",
    about: "linear-gradient(135deg, #1e3a8a 0%, #60a5fa 100%)",
    service: "#dbeafe",
    contact: "linear-gradient(135deg, #1d4ed8 0%, #93c5fd 100%)",
  };
}
