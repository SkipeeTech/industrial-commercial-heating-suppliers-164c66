# Variant template — performance & loading architecture

This document describes how the **variant-based landing page template** (`templates/variant-based-landing-page-template/`) loads JS, fonts, and images after the performance pass. It is for maintainers adding sections or debugging LCP / CLS / bundle size.

## Sync vs async sections

- **Sync (critical path):** `nav` and `hero` are imported statically in `SectionRenderer.tsx` so they parse with the main shell and stay LCP-friendly.
- **Partition rule:** In `App.tsx` (`SinglePageSectionList`) and `DynamicPage.tsx`, `partitionSectionsThroughHero()` keeps **all sections from the start of the list through `hero`** synchronous. Everything **after `hero`** is wrapped in **one `<Suspense>` per section** with `fallback={null}` to avoid a visible “loading” flash while still allowing progressive chunk loading.
- **If there is no `hero`:** The first **two** section IDs stay sync (e.g. `nav` + first content block on odd layouts).

## `DeferredMount`

Used in `SectionRenderer` for:

- `guidedFlow`, `sliderImages`, `sliderTestimonials`
- All `generic:…` single-section inserts

Behavior:

- **`defer={false}`:** Children render immediately (normal lazy + Suspense only).
- **`defer={true}`:** A **placeholder** is shown until the block intersects the viewport (`IntersectionObserver`, `rootMargin` ~280px). Placeholder uses **`minHeight`** (see `VIEWPORT_DEFERRED_MIN_HEIGHT` in `sectionLazyComponents.tsx`) and **`background: var(--bg)`** to reduce CLS and color pop-in.
- **No `IntersectionObserver`:** Placeholder is skipped and children mount immediately (older browsers / restricted environments).

## Lazy section imports & failures

- Lazy factories live in `sectionLazyComponents.tsx`, wrapped with **`safeLazySection`**: failed dynamic `import()` logs to the console and renders **`null`** for that section instead of crashing the whole app.
- **Chunk grouping:** `vite.config.ts` `manualChunks` merges **`slider-images`** and **`slider-testimonials`** into a shared **`section-sliders`** chunk to avoid two near-duplicate tiny bundles.

## Font loading

- Global `@fontsource` imports were removed from `src/styles/index.css`.
- `main.tsx` calls `prefetchSiteFontStyles(siteData.fontFamily)` **before** `root.render`, so only the **active** variable family CSS loads (Roboto, DM Sans, Montserrat, or Playfair Display). **Italic-only** CSS entry files are not loaded by default (payload reduction).
- Unknown `fontFamily` values fall back to **Roboto** CSS; if that import fails, a second attempt still logs errors only.
- `@fontsource-variable` CSS uses **`font-display: swap`** on the generated `@font-face` rules.

## Image pipeline (`ResponsiveCmsImage`)

- Master **`.webp`** URLs from storage can get synthetic **`…-w{width}.webp`** `srcSet` entries.
- Width list must stay aligned with **`RESPONSIVE_VARIANT_WIDTHS`** in the main app `app/api/upload/image/route.ts` and `src/app/components/utils/responsiveWebpWidths.ts`.
- On variant failure, the component falls back to the canonical `src` (see `ResponsiveCmsImage.tsx` `onError`).

## Adding a new section

1. Add the section ID to **`singlePageSections`** / page `sections` in site data as today.
2. Create the section module under `src/app/components/<name>/`.
3. Register a **`React.lazy`** entry in **`sectionLazyComponents.tsx`** and add it to **`LAZY_SECTION_COMPONENTS`**.
4. If the section is **LCP-critical**, consider keeping it **before or including `hero`** in the ordered list, or promote it to a **static import** in `SectionRenderer.tsx` (only when justified).
5. If it is **heavy and below the fold**, add its ID to **`VIEWPORT_DEFERRED_SECTION_IDS`** and set a sensible **`VIEWPORT_DEFERRED_MIN_HEIGHT`**.
6. Wrap usage is already handled by **`SectionRenderer`** + **`App`** / **`DynamicPage`** Suspense lists.

## SEO & head

- **`DocumentHead`** and routing are unchanged; content order in the DOM still follows **`singlePageSections`**.
- Crawlers that execute JS see the same section order; deferred sections appear when their chunks run (same as any CSR app). Primary marketing copy in **nav + hero** remains on the initial sync path.

## Analysis

- Run **`npm run build:analyze`** and open **`dist/stats.html`** for a treemap of the last build.

## Removed / unused dependencies (audit)

The following were **not imported from `src/`** and were removed from `package.json` (or dead files deleted):

- `@mui/material`, `@mui/icons-material`
- `react-slick`, `recharts`, `embla-carousel-react`
- `react-dnd`, `react-dnd-html5-backend`, `react-popper`, `@popperjs/core`, `react-responsive-masonry`

**Still present but lightly / indirectly used:** many `@radix-ui/*` packages via `components/ui/*` (e.g. contact/booking). Further reduction needs a deliberate UI audit, not silent removal.

Deleted unused UI primitives: `ui/chart.tsx`, `ui/carousel.tsx`.

## Tradeoffs

- **More HTTP/2 requests** for section chunks vs one monolith; mitigated by lazy + deferred mount.
- **Failed chunk** → empty section (logged); app shell remains.
- **Generic blocks** defer by default → slight delay until scroll; improves first-load bytes.

## Future work (not implemented here)

- Optional `content-visibility: auto` on long static sections (validate CLS).
- Radix / `lucide-react` tree-shaking or route-level UI splits if `stats.html` shows them dominating `index` after section split.
