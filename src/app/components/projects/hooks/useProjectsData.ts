/**
 * Hook to extract and normalize projects data from siteData
 */

import type { ProjectsData } from '../types';
import { resolveImageUrl } from '../../../utils/resolveImageUrl';

export function useProjectsData(siteData: any): ProjectsData {
  const projects = (siteData.projects || []).map((p: any) => {
    const raw = p.imageUrl || p.image_url || '';
    return {
    id: p.id,
    title: p.title || '',
    description: p.description || '',
    imageUrl: raw ? resolveImageUrl(String(raw), 'below') : '',
    category: p.category || '',
    location: p.location || '',
    completedDate: p.completedDate || p.completed_date || '',
    link: p.link || '',
  };
  });

  const typography = {
    h1: siteData.typographyH1 || { size: '56px', weight: 700, lineHeight: 1.1, letterSpacing: '-0.02em' },
    h2: siteData.typographyH2 || { size: '48px', weight: 700, lineHeight: 1.2, letterSpacing: '-0.01em' },
    h3: siteData.typographyH3 || { size: '32px', weight: 600, lineHeight: 1.3, letterSpacing: '0em' },
    h4: siteData.typographyH4 || { size: '24px', weight: 600, lineHeight: 1.4, letterSpacing: '0em' },
    body: siteData.typographyBody || { size: '16px', weight: 400, lineHeight: 1.6 },
    bodyLarge: siteData.typographyBodyLarge || { size: '18px', weight: 400, lineHeight: 1.6 },
    label: siteData.typographyLabel || { size: '13px', weight: 600, letterSpacing: '0.05em', transform: 'uppercase' },
  };

  const spacing = {
    xs: siteData.spacingXs || '6px',
    sm: siteData.spacingSm || '12px',
    md: siteData.spacingMd || '18px',
    lg: siteData.spacingLg || '24px',
    xl: siteData.spacingXl || '36px',
    xxl: siteData.spacingXxl || '60px',
  };

  return {
    projects,
    projectsSectionTitle: siteData.projectsSectionTitle || 'Our Projects',
    projectsSectionSubtitle: siteData.projectsSectionSubtitle || 'PROJECTS',
    typography,
    spacing,
  };
}
