/**
 * Team Page Component (Multi-page mode)
 * Renders Team section + Footer
 */

import React from 'react';
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { Team } from "@/app/components/team/Team";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";

export function TeamPage() {
  const { siteData, styleVars } = prepareAppData();

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      <NavVariants siteData={siteData} Button={Button} />
      <FixedHeaderSpacer />
      <Team siteData={siteData} />
      <Footer siteData={siteData} />
    </PageLayout>
  );
}

