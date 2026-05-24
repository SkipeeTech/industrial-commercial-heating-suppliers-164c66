/**
 * Default Pages Configuration Utility
 * Generates default page configurations for backward compatibility
 */

import type { PageConfig } from "@/app/types/variant-config";

/**
 * Generate default pages configuration
 * Mirrors the original hardcoded page structure
 */
export function generateDefaultPages(): PageConfig[] {
  return [
    {
      id: "home",
      path: "/",
      title: "Home",
      sections: ["nav", "hero", "footer"],
    },
    {
      id: "about",
      path: "/about",
      title: "About",
      sections: ["nav", "about", "footer"],
    },
    {
      id: "services",
      path: "/services",
      title: "Services",
      sections: ["nav", "services", "footer"],
    },
    {
      id: "contact",
      path: "/contact",
      title: "Contact",
      sections: ["nav", "contact", "footer"],
    },
    {
      id: "team",
      path: "/team",
      title: "Team",
      sections: ["nav", "team", "footer"],
    },
  ];
}
