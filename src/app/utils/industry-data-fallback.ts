/**
 * Industry data fallback utility
 * Provides default industry-specific content when siteData transformation fails
 * Extracted from landing-page-generator/src/app/App.tsx (lines 576-669)
 */

import { getIndustryIcons } from "@/app/utils/industry-icons";
import type { IndustryData } from "@/app/types/variant-config";

/**
 * Generate industry-specific data based on keyword
 * Used as fallback when siteData transformation is not available
 * Exact match with landing-page-generator implementation
 */
export function getIndustryData(keyword: string): IndustryData {
  const k = keyword.toLowerCase();
  const icons = getIndustryIcons(keyword);

  if (k.includes("clean") || k.includes("housekeep") || k.includes("maid")) {
    return {
      businessName: "Apex",
      subtitle: "Cleaning",
      icon: icons.badge,
      services: [
        {
          icon: icons.primary[0],
          name: "Deep Cleaning",
          desc: "Comprehensive top-to-bottom home refresh with attention to every detail",
        },
        {
          icon: icons.primary[5],
          name: "Regular Maintenance",
          desc: "Weekly or bi-weekly service plans tailored to your schedule",
        },
        {
          icon: icons.primary[4],
          name: "Move-In/Out",
          desc: "Turnover-ready property preparation for seamless transitions",
        },
        {
          icon: icons.primary[2],
          name: "Eco-Friendly Options",
          desc: "Green products and sustainable practices for conscious living",
        },
        {
          icon: icons.primary[3],
          name: "Same-Day Service",
          desc: "Emergency cleaning when you need it most",
        },
        {
          icon: icons.trust,
          name: "Satisfaction Guaranteed",
          desc: "We re-clean if you are not completely satisfied",
        },
      ],
      headline: "Spotless spaces.\nEffortless living.",
      subhead:
        "Premium cleaning services delivered with precision, transparency, and care.",
      manifesto:
        "We believe your space should elevate your life, not burden it. Every surface, every corner, every detail receives the same level of attention—because exceptional environments are built on consistent excellence.",
      cta1: "Book Service",
      cta2: "View Packages",
      trustItems: [
        "Online Booking",
        "Professional Invoicing",
        "Secure Payments",
      ],
      icons,
    };
  }

  if (k.includes("plumb") || k.includes("pipe")) {
    return {
      businessName: "Apex",
      subtitle: "Plumbing",
      icon: icons.badge,
      services: [
        {
          icon: icons.primary[0],
          name: "Emergency Repairs",
          desc: "24/7 response for urgent leaks, clogs, and water emergencies",
        },
        {
          icon: icons.service,
          name: "Fixture Installation",
          desc: "Expert installation of faucets, sinks, toilets, and showers",
        },
        {
          icon: icons.primary[5],
          name: "Whole-Home Repiping",
          desc: "Complete system upgrades for aging or damaged plumbing infrastructure",
        },
        {
          icon: icons.badge,
          name: "Water Heater Service",
          desc: "Repair, maintenance, and replacement for all heater types",
        },
        {
          icon: icons.trust,
          name: "Drain Cleaning",
          desc: "Camera inspection and hydro-jetting for stubborn blockages",
        },
        {
          icon: icons.primary[4],
          name: "Backflow Prevention",
          desc: "Certified testing and device installation for water safety",
        },
      ],
      headline: "Precision\nplumbing.",
      subhead:
        "Licensed professionals delivering reliable service with transparent pricing.",
      manifesto:
        "Water is the foundation of every home. Our work ensures it flows exactly where it should—safely, efficiently, and without compromise. We approach every job with technical precision and respect for your property.",
      cta1: "Get Quote",
      cta2: "Emergency Call",
      trustItems: [
        "Online Booking",
        "Professional Invoicing",
        "Secure Payments",
      ],
      icons,
    };
  }

  if (k.includes("electric") || k.includes("wire")) {
    return {
      businessName: "Apex",
      subtitle: "Electrical",
      icon: icons.badge,
      services: [
        {
          icon: icons.service,
          name: "Panel Upgrades",
          desc: "Modern electrical panel installation for increased capacity",
        },
        {
          icon: icons.primary[5],
          name: "Whole-Home Rewiring",
          desc: "Safety-first electrical modernization for older properties",
        },
        {
          icon: icons.badge,
          name: "Safety Inspections",
          desc: "Code compliance verification and hazard detection",
        },
        {
          icon: icons.primary[1],
          name: "Lighting Design",
          desc: "Interior and exterior lighting solutions for ambiance and function",
        },
        {
          icon: icons.primary[4],
          name: "EV Charger Install",
          desc: "Level 2 home charging stations for electric vehicles",
        },
        {
          icon: icons.primary[3],
          name: "Emergency Service",
          desc: "24/7 urgent electrical repairs and safety response",
        },
      ],
      headline: "Engineered\nfor safety.",
      subhead:
        "Expert electrical services from licensed professionals you can trust.",
      manifesto:
        "Electrical work is invisible until something goes wrong. We ensure it never does. Every connection, every circuit, every installation is executed to the highest safety standards—because your home and family deserve nothing less.",
      cta1: "Schedule Service",
      cta2: "Emergency",
      trustItems: ["Online Booking", "Professional Invoicing", "Secure Payments"],
      icons,
    };
  }

  return {
    businessName: "Apex",
    subtitle: "Services",
    icon: icons.badge,
    services: [
      {
        icon: icons.service,
        name: "Expert Installation",
        desc: "Professional setup and deployment with precision execution",
      },
      {
        icon: icons.badge,
        name: "Maintenance Plans",
        desc: "Ongoing care and protection for lasting performance",
      },
      {
        icon: icons.primary[4],
        name: "Premium Upgrades",
        desc: "Enhanced features and performance optimization",
      },
      {
        icon: icons.primary[3],
        name: "Emergency Service",
        desc: "24/7 urgent response when you need it most",
      },
      {
        icon: icons.trust,
        name: "Quality Guarantee",
        desc: "Satisfaction backed by comprehensive warranty coverage",
      },
      {
        icon: icons.primary[5],
        name: "Full-Service Options",
        desc: "Complete end-to-end solutions tailored to your needs",
      },
    ],
    headline: "Professional\nservice.",
    subhead: "Book online, receive professional invoices, and pay securely.",
    manifesto:
      "We combine expert workmanship with modern convenience. Book appointments online, receive clear itemized invoices, and pay securely - all while getting the quality service you expect.",
    cta1: "Book Now",
    cta2: "Learn More",
    trustItems: ["Online Booking", "Professional Invoicing", "Secure Payments"],
    icons,
  };
}
