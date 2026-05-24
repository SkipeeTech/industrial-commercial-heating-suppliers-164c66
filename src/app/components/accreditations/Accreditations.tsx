/**
 * Main Accreditations component - single variant
 */

import React from "react";
import { AccreditationsVariant0 } from "./variants/AccreditationsVariant0";
import type { AccreditationsProps } from "./types";

export function Accreditations({ siteData }: AccreditationsProps) {
  return <AccreditationsVariant0 siteData={siteData} />;
}

export default Accreditations;
