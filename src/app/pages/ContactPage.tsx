/**
 * Contact Page Component (Multi-page mode)
 * Renders Contact section + Footer
 */

import React from 'react';
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { Contact } from "@/app/components/contact/Contact";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";

export function ContactPage() {
  const { siteData, styleVars } = prepareAppData();

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      <NavVariants siteData={siteData} Button={Button} />
      <FixedHeaderSpacer />
      <Contact siteData={siteData} isFirstContentSection />
      <Footer siteData={siteData} />
    </PageLayout>
  );
}

