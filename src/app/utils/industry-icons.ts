import {
  CheckCircle2,
  Award,
  Clock,
  Shield,
  Wrench,
  Droplet,
  Zap,
  Home,
  Hammer,
  Sparkles,
  Car,
  Sun,
  Star,
} from "lucide-react";

/**
 * Returns industry-specific icon components for rendering
 * This is template-specific and returns React components, not strings
 */
export function getIndustryIcons(keyword: string) {
  const k = keyword.toLowerCase();

  // Plumbing / Water / Drain
  if (
    k.includes("plumb") ||
    k.includes("pipe") ||
    k.includes("drain") ||
    k.includes("water")
  ) {
    return {
      primary: [Droplet, Wrench, Shield, CheckCircle2, Clock, Award],
      badge: Shield,
      trust: CheckCircle2,
      service: Wrench,
    };
  }

  // Electrical / Solar / Lighting
  if (
    k.includes("electric") ||
    k.includes("wire") ||
    k.includes("solar") ||
    k.includes("light")
  ) {
    return {
      primary: [Zap, Shield, CheckCircle2, Clock, Award, Wrench],
      badge: Zap,
      trust: Shield,
      service: Zap,
    };
  }

  // HVAC / Heating / Cooling
  if (
    k.includes("hvac") ||
    k.includes("heat") ||
    k.includes("cool") ||
    k.includes("air")
  ) {
    return {
      primary: [Sun, Shield, CheckCircle2, Clock, Award, Wrench],
      badge: Sun,
      trust: Shield,
      service: Sun,
    };
  }

  // Cleaning / Maid / Housekeeping
  if (
    k.includes("clean") ||
    k.includes("maid") ||
    k.includes("housekeep") ||
    k.includes("janitor")
  ) {
    return {
      primary: [Sparkles, CheckCircle2, Shield, Clock, Award, Home],
      badge: Sparkles,
      trust: CheckCircle2,
      service: Sparkles,
    };
  }

  // Roofing / Gutter
  if (k.includes("roof") || k.includes("gutter")) {
    return {
      primary: [Home, Shield, CheckCircle2, Clock, Award, Wrench],
      badge: Home,
      trust: Shield,
      service: Home,
    };
  }

  // Landscape / Gardening
  if (
    k.includes("landscape") ||
    k.includes("lawn") ||
    k.includes("garden") ||
    k.includes("tree")
  ) {
    return {
      primary: [Sun, Droplet, CheckCircle2, Shield, Award, Clock],
      badge: Sun,
      trust: CheckCircle2,
      service: Sun,
    };
  }

  // Construction / Remodel / Builder
  if (
    k.includes("construct") ||
    k.includes("remodel") ||
    k.includes("build") ||
    k.includes("contractor")
  ) {
    return {
      primary: [Hammer, Shield, CheckCircle2, Clock, Award, Wrench],
      badge: Hammer,
      trust: Shield,
      service: Hammer,
    };
  }

  // Auto Detailing / Car Care
  if (
    k.includes("detail") ||
    k.includes("auto") ||
    k.includes("car") ||
    k.includes("ceramic")
  ) {
    return {
      primary: [Car, Sparkles, CheckCircle2, Shield, Award, Clock],
      badge: Car,
      trust: CheckCircle2,
      service: Car,
    };
  }

  // Default: Premium Trade
  return {
    primary: [Shield, CheckCircle2, Wrench, Clock, Award, Star],
    badge: Shield,
    trust: CheckCircle2,
    service: Wrench,
  };
}
