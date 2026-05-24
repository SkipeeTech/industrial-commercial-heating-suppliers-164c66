/**
 * Main Nav component router
 * Routes to appropriate variant based on sectionIndices.nav (0, 1, 2, or 3).
 */

import React from "react";
import { NavVariant0 } from "./variants/NavVariant0";
import { NavVariant1 } from "./variants/NavVariant1";
import { NavVariant2 } from "./variants/NavVariant2";
import { NavVariant3 } from "./variants/NavVariant3";
import type { NavProps } from "./types";

export function Nav({ siteData, Button }: NavProps) {
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };
  const useDudaNav = siteData.navStyle === "duda-classic";
  const index = useDudaNav ? 3 : sectionIndices.nav % 4;

  switch (index) {
    case 0:
      return <NavVariant0 siteData={siteData} Button={Button} />;
    case 1:
      return <NavVariant1 siteData={siteData} Button={Button} />;
    case 2:
      return <NavVariant2 siteData={siteData} Button={Button} />;
    case 3:
      return <NavVariant3 siteData={siteData} Button={Button} />;
    default:
      return <NavVariant0 siteData={siteData} Button={Button} />;
  }
}

export default Nav;

