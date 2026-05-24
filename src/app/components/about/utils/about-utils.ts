/**
 * Utility functions for About components
 */

import type { ValueItem, ProcessStep } from "../types";
import { resolveScrapedImageUrl } from "../../../utils/scraped-image-url";

/**
 * Returns default 4 core values
 */
export function getDefaultCoreValues(): ValueItem[] {
  return [
    {
      title: "Quality First",
      desc: "Every project meets our rigorous standards",
      number: "01",
    },
    {
      title: "Clear Communication",
      desc: "You always know what to expect",
      number: "02",
    },
    {
      title: "Long-Term Thinking",
      desc: "We build relationships, not transactions",
      number: "03",
    },
    {
      title: "Continuous Improvement",
      desc: "Always learning, always evolving",
      number: "04",
    },
  ];
}

/**
 * Returns default 4-step process
 */
export function getDefaultProcessSteps(): ProcessStep[] {
  return [
    { title: "Discovery", desc: "We listen to understand your needs" },
    { title: "Planning", desc: "Clear roadmap and expectations" },
    { title: "Execution", desc: "Professional work with updates" },
    { title: "Follow-Up", desc: "Support that lasts" },
  ];
}

/**
 * Returns about image URL with fallback
 */
export function getAboutImageUrl(imageUrl?: string): string | undefined {
  return resolveScrapedImageUrl(imageUrl, "below");
}
