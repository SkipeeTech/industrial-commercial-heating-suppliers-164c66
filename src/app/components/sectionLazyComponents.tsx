import {
  lazy,
  type ComponentType,
  type LazyExoticComponent,
} from "react";
import SliderImages from "./slider-images/SliderImages";

/** Defer mount until near viewport (placeholder reserves space). Keep empty — defer caused scroll jumps. */
export const VIEWPORT_DEFERRED_SECTION_IDS = new Set<string>([]);

export const VIEWPORT_DEFERRED_MIN_HEIGHT: Record<string, string> = {
  guidedFlow: "min(520px, 78vh)",
  sliderTestimonials: "280px",
};

/** Lazy import that logs failures and renders nothing instead of throwing (avoids blank root). */
function safeLazySection<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
  debugName: string
): LazyExoticComponent<T> {
  return lazy(async () => {
    try {
      return await factory();
    } catch (err) {
      console.error(
        `[section-lazy] Failed to load section module: ${debugName}`,
        err
      );
      const Missing: ComponentType<Record<string, never>> = () => null;
      return { default: Missing as unknown as T };
    }
  });
}

export const lazyGenericSingleSection = safeLazySection(
  () =>
    import("./generic/GenericSingleSection").then((m) => ({
      default: m.GenericSingleSection,
    })),
  "GenericSingleSection"
);

const lazyAbout = safeLazySection(
  () => import("./about/About").then((m) => ({ default: m.About })),
  "About"
);
const lazyServices = safeLazySection(
  () => import("./services/Services").then((m) => ({ default: m.Services })),
  "Services"
);
const lazyContact = safeLazySection(
  () => import("./contact/Contact").then((m) => ({ default: m.Contact })),
  "Contact"
);
const lazyGuidedFlow = safeLazySection(
  () => import("./guided-flow/GuidedFlow").then((m) => ({ default: m.GuidedFlow })),
  "GuidedFlow"
);
const lazyTeam = safeLazySection(
  () => import("./team/Team").then((m) => ({ default: m.Team })),
  "Team"
);
const lazyLocation = safeLazySection(
  () => import("./location/Location").then((m) => ({ default: m.Location })),
  "Location"
);
const lazyGeneric = safeLazySection(
  () => import("./generic/Generic").then((m) => ({ default: m.Generic })),
  "Generic"
);
const lazyProjects = safeLazySection(
  () => import("./projects/Projects").then((m) => ({ default: m.Projects })),
  "Projects"
);
const lazyTestimonials = safeLazySection(
  () =>
    import("./testimonials/Testimonials").then((m) => ({
      default: m.Testimonials,
    })),
  "Testimonials"
);
const lazyAccreditations = safeLazySection(
  () =>
    import("./accreditations/Accreditations").then((m) => ({
      default: m.Accreditations,
    })),
  "Accreditations"
);
const lazyBrandList = safeLazySection(
  () => import("./brand-list/BrandList").then((m) => ({ default: m.BrandList })),
  "BrandList"
);
const lazyBulletList = safeLazySection(
  () =>
    import("./sections/bullet-list/BulletList").then((m) => ({ default: m.BulletList })),
  "BulletList"
);
const lazyEnquiryBlock = safeLazySection(
  () =>
    import("./sections/enquiry-block/EnquiryBlock").then((m) => ({
      default: m.EnquiryBlock,
    })),
  "EnquiryBlock"
);
const lazySliderTestimonials = safeLazySection(
  () =>
    import("./slider-testimonials/SliderTestimonials").then((m) => ({
      default: m.SliderTestimonials,
    })),
  "SliderTestimonials"
);
const lazyFooter = safeLazySection(
  () => import("./footer/Footer").then((m) => ({ default: m.Footer })),
  "Footer"
);
const lazyImportedRow = safeLazySection(
  () =>
    import("./imported-row/ImportedRow").then((m) => ({ default: m.ImportedRow })),
  "ImportedRow"
);

export type LazyOrSyncSectionComponent =
  | LazyExoticComponent<ComponentType<any>>
  | ComponentType<any>;

export const LAZY_SECTION_COMPONENTS: Record<string, LazyOrSyncSectionComponent> =
  {
    about: lazyAbout,
    services: lazyServices,
    contact: lazyContact,
    guidedFlow: lazyGuidedFlow,
    team: lazyTeam,
    location: lazyLocation,
    generic: lazyGeneric,
    projects: lazyProjects,
    testimonials: lazyTestimonials,
    accreditations: lazyAccreditations,
    brandList: lazyBrandList,
    bulletList: lazyBulletList,
    enquiryBlock: lazyEnquiryBlock,
    sliderImages: SliderImages,
    sliderTestimonials: lazySliderTestimonials,
    importedRow: lazyImportedRow,
    footer: lazyFooter,
  };
