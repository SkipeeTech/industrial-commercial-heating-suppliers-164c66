/**
 * Service Detail Page Component (Multi-page mode)
 * Renders Service Detail section + Footer
 */

import React from 'react';
import { useParams } from 'react-router-dom';
import { Nav as NavVariants } from "@/app/components/NavVariants";
import { ServiceDetail } from "@/app/components/services/components/ServiceDetail";
import { Footer } from "@/app/components/footer/Footer";
import { Button } from "@/app/components/Button";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { FixedHeaderSpacer } from "@/app/components/layouts/FixedHeaderSpacer";
import { prepareAppData } from "@/app/utils/app-data";

export function ServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { siteData, styleVars } = prepareAppData();

  // Find the service by index (serviceId is the index)
  const serviceIndex = serviceId ? parseInt(serviceId, 10) : -1;
  const services = siteData.services || [];
  const service = serviceIndex >= 0 && serviceIndex < services.length 
    ? services[serviceIndex] 
    : null;

  // Extract typography and spacing tokens (match Services section / TypographyTokens)
  const typography = {
    h1: siteData.typographyH1 || {
      size: '56px',
      weight: 700,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
    },
    h2: siteData.typographyH2 || {
      size: '48px',
      weight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
    },
    h3: siteData.typographyH3 || {
      size: '32px',
      weight: 600,
      lineHeight: 1.3,
      letterSpacing: '0em',
    },
    h4: siteData.typographyH4 || {
      size: '24px',
      weight: 600,
      lineHeight: 1.4,
      letterSpacing: '0em',
    },
    body: siteData.typographyBody || {
      size: '16px',
      weight: 400,
      lineHeight: 1.6,
    },
    bodyLarge: siteData.typographyBodyLarge || {
      size: '18px',
      weight: 400,
      lineHeight: 1.6,
    },
    label: siteData.typographyLabel || {
      size: '13px',
      weight: 600,
      letterSpacing: '0.05em',
      transform: 'uppercase',
    },
  };

  const spacing = {
    xs: siteData.spacingXs || '6px',
    sm: siteData.spacingSm || '12px',
    md: siteData.spacingMd || '18px',
    lg: siteData.spacingLg || '24px',
    xl: siteData.spacingXl || '36px',
    xxl: siteData.spacingXxl || '60px',
  };

  const gridMaxWidth = siteData.gridMaxWidth || '1280px';

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      <NavVariants siteData={siteData} Button={Button} />
      <FixedHeaderSpacer />
      {service ? (
        <ServiceDetail
          service={service}
          index={serviceIndex}
          typography={typography}
          spacing={spacing}
          gridMaxWidth={gridMaxWidth}
          siteData={siteData}
        />
      ) : (
        <div
          style={{
            padding: '60px 20px',
            textAlign: 'center',
            color: 'var(--text-secondary)',
          }}
        >
          <h1>Service Not Found</h1>
          <p>The service you're looking for doesn't exist.</p>
        </div>
      )}
      <Footer siteData={siteData} />
    </PageLayout>
  );
}

