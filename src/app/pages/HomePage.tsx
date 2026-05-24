/**
 * Home Page Component (Multi-page mode)
 * Renders Hero + Footer only
 */

import React from "react";
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { Hero } from "@/app/components/hero/Hero";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";

export function HomePage() {
  const { siteData, styleVars } = prepareAppData();

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      <NavVariants siteData={siteData} Button={Button} />
      <FixedHeaderSpacer />
      <Hero siteData={siteData} Button={Button} />
      <Footer siteData={siteData} />
    </PageLayout>
  );
}
