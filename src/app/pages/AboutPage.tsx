/**
 * About Page Component (Multi-page mode)
 * Renders About section + Footer
 */

import React from 'react';
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { About } from "@/app/components/about/About";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";

export function AboutPage() {
  const { siteData, styleVars } = prepareAppData();

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      <NavVariants siteData={siteData} Button={Button} />
      <FixedHeaderSpacer />
      <About siteData={siteData} isFirstContentSection />
      <Footer siteData={siteData} />
    </PageLayout>
  );
}

