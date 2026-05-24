/**
 * VARIANT 0: Location Section (Variant 1 from sections_variants)
 * White background, centered header, 3-column info cards, full-width map
 */

import React from "react";
import { MapPin, Phone, Clock } from "lucide-react";
import { useLocationData } from "../hooks/useLocationData";
import { SectionContainer } from "../../layouts/SectionContainer";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import type { LocationVariantProps } from "../types";

export function LocationVariant0({ siteData }: LocationVariantProps) {
  const {
    locationSectionTitle,
    locationSectionDescription,
    locationInfo,
    mapEmbedUrl,
    latitude = 37.7749,
    longitude = -122.4194,
  } = useLocationData(siteData);

  const placeholderPattern = /YOUR_GOOGLE_MAPS_API_KEY/;
  const hasValidMapUrl =
    mapEmbedUrl &&
    typeof mapEmbedUrl === "string" &&
    mapEmbedUrl.trim() !== "" &&
    !placeholderPattern.test(mapEmbedUrl) &&
    (mapEmbedUrl.includes("google.com/maps/embed") ||
      /google\.com\/maps.*output=embed/i.test(mapEmbedUrl) ||
      /maps\.google\.com\/maps/i.test(mapEmbedUrl));

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.location);

  return (
    <section id="location" className="w-full" style={{ ...styleVars, background: "var(--bg)" }}>
      {/* Header and info cards (Address, Phone, Hours) commented out – location section is map only
      <SectionContainer siteData={siteData} background="var(--bg)">
        <div>
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="font-[family-name:var(--font-family)] text-4xl font-bold tracking-tight text-[var(--text)] mb-4 leading-tight lg:text-5xl">
              {locationSectionTitle}
            </h2>
            {locationSectionDescription && (
              <p className="font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed">
                {locationSectionDescription}
              </p>
            )}
          </div>

          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div
              className="flex items-start gap-4 rounded-none border-l-4 border-l-[var(--accent)] p-6"
              style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
            >
              <div className={cardIcon}>
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className={cardTitle}>Address</h3>
                <p className={cardText}>{locationInfo.address}</p>
                <p className={cardText}>{locationInfo.city}</p>
              </div>
            </div>

            <div
              className="flex items-start gap-4 rounded-none border-l-4 border-l-[var(--accent)] p-6"
              style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
            >
              <div className={cardIcon}>
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className={cardTitle}>Phone</h3>
                <p className={cardText}>{locationInfo.phone}</p>
              </div>
            </div>

            <div
              className="flex items-start gap-4 rounded-none border-l-4 border-l-[var(--accent)] p-6"
              style={{ backgroundColor: "color-mix(in srgb, var(--bg) 90%, rgba(255,255,255,0.12))" }}
            >
              <div className={cardIcon}>
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className={cardTitle}>Hours</h3>
                <p className={cardText}>{locationInfo.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
      */}

      <div className="w-full">
        <div className="relative h-[600px] w-full overflow-hidden">
          {hasValidMapUrl ? (
            <iframe
              src={mapEmbedUrl}
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              title="Business Location Map"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface)]">
              <div className="max-w-2xl px-4 text-center md:px-6">
                <MapPin className="mx-auto mb-4 h-16 w-16 text-[var(--text)] opacity-60" />
                <h3 className="font-[family-name:var(--font-family)] text-2xl font-semibold text-[var(--text)] mb-3 leading-tight">
                  Google Maps Integration
                </h3>
                <p className="font-[family-name:var(--font-family)] text-base text-[var(--text)] opacity-90 mb-6 leading-relaxed">
                  To display your business location, add your Google Maps API key and embed URL.
                </p>
                <div className="rounded-lg bg-[var(--bg)] p-6 text-left">
                  <p className="font-mono text-sm text-[var(--text)] mb-2 leading-normal">
                    1. Get a Google Maps API key from Google Cloud Console
                  </p>
                  <p className="font-mono text-sm text-[var(--text)] mb-2 leading-normal">
                    2. Enable "Maps Embed API"
                  </p>
                  <p className="font-mono text-sm text-[var(--text)] m-0 leading-normal">
                    3. Pass your embed URL via the mapEmbedUrl prop
                  </p>
                </div>
                <p className="mt-4 font-[family-name:var(--font-family)] text-xs text-[var(--text)] opacity-80 leading-normal">
                  Location: {latitude}, {longitude}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
