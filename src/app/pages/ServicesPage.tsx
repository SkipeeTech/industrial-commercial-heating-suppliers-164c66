/**
 * Services Page Component (Multi-page mode)
 * Renders Services section + Footer
 */

import React from 'react';
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { Services } from "@/app/components/services/Services";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";

export function ServicesPage() {
  const { siteData, styleVars } = prepareAppData();

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      <NavVariants siteData={siteData} Button={Button} />
      <FixedHeaderSpacer />
      <Services siteData={siteData} />
      <Footer siteData={siteData} />
    </PageLayout>
  );
}

