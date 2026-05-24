# Variant-Based Landing Page Template

This is a highly customizable single-page landing site template with variant-based design system. Each UI section (Hero, Services, About, Contact, Nav, Footer) has multiple distinct visual variants that can be selected independently.

## Running Locally

### Prerequisites

- Node.js (v18 or higher)
- npm or pnpm

### Setup

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start development server**:

   ```bash
   npm run dev
   ```

   The site will be available at `http://localhost:5173` (or the port Vite assigns)

3. **Build for production**:
   ```bash
   npm run build
   ```
   Output will be in the `dist/` directory

## Testing Template Dynamically

Edit the mock config files to test different configurations:

### Edit Business Data

**File**: `src/config/siteData.ts`

- Change `businessName` to test industry detection:
  - `"Apex Plumbing"` → triggers plumbing industry content
  - `"Apex Electrical"` → triggers electrical industry content
  - `"Apex Cleaning"` → triggers cleaning industry content
- Modify `serviceChips` array to test different services
- Change `primaryColor` and `secondaryColor` to test theme colors
- Update `tagline`, `location`, contact info, etc.

### Edit Variant Configuration

**File**: `src/config/variantConfig.ts`

- Change `sectionIndices` to test different layout variants:
  - `nav: 0-5` (6 navigation variants)
  - `hero: 0-9` (10 hero variants)
  - `about: 0-9` (10 about variants)
  - `services: 0-5` (6 services variants)
  - `contact: 0-9` (10 contact variants)
  - `footer: 0-9` (10 footer variants)
- Modify `styleFamily` to see different design styles:
  - `"clean-modern"`, `"modern-professional"`, `"luxury-editorial"`, etc.
- Adjust `microVariations` to test layout tweaks

Changes will be reflected immediately when running `npm run dev`.

## Template Structure

```
variant-based-landing-page-template/
├── src/
│   ├── app/
│   │   ├── App.tsx              # Main app component
│   │   ├── components/          # Section variant components
│   │   ├── types/               # TypeScript type definitions
│   │   └── utils/               # Utility functions
│   ├── config/                  # Config files (mock for local testing)
│   │   ├── siteData.ts          # Business data and content
│   │   └── variantConfig.ts     # Variant selections and styles
│   ├── main.tsx                 # Entry point
│   └── styles/                  # Global styles
├── vite.config.ts               # Vite configuration
├── package.json                 # Dependencies
└── index.html                   # HTML template
```

## Key Features

- **Variant System**: Each section has multiple layout variants
- **Style Controls**: Full control over design system (colors, typography, spacing)
- **Industry-Adaptive**: Content adapts based on business type
- **Self-Contained**: No dependencies on site-builder project files
- **Mock Data**: Easy local testing with editable config files

## Notes

- Mock config files (`src/config/*.ts`) are replaced during deployment with actual data
- For local development, edit the mock files directly to test different scenarios
- The template uses Vite for building and development
