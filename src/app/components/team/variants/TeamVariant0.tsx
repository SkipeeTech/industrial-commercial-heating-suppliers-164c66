/**
 * VARIANT 0: 4-Column Grid (Variant 1 from sections_variants)
 * Slate-50 background, centered header, white cards with shadow
 */

import React from "react";
import { useTeamData } from "../hooks/useTeamData";
import { getTeamMemberImageUrl } from "../utils/team-utils";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_CARD_TITLE_CLASS, SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import type { TeamVariantProps } from "../types";

export function TeamVariant0({ siteData }: TeamVariantProps) {
  const { teamMembers, teamPageTitle, teamPageSubtitle } = useTeamData(siteData);
  const sectionTitle = teamPageTitle || "Our Team";
  const sectionDescription = teamPageSubtitle || "";
  const styleVars = getSectionStyleVars(siteData.sectionTokens?.team);

  return (
    <section id="team" className="w-full bg-[var(--bg)] py-8 md:py-10 mb-24 md:mb-32 lg:mb-40" style={{ ...styleVars, background: "var(--bg)" }}>
      <div className={`mx-auto w-full ${CONTENT_PADDING_X}`}>
        <div className="mx-auto mb-12 md:mb-16 max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-family)] font-bold text-3xl md:text-4xl text-[var(--text)] tracking-tight leading-tight mb-4">
            {sectionTitle}
          </h2>
          {sectionDescription && (
            <p className="font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed">
              {sectionDescription}
            </p>
          )}
        </div>

        {teamMembers.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => {
              const imageUrl = getTeamMemberImageUrl(member.imageUrl, index);
              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-none shadow-md transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                  style={{ backgroundColor: "color-mix(in srgb, var(--bg) 88%, rgba(255,255,255,0.15))" }}
                >
                  <div className="overflow-hidden border-b-4 border-b-[var(--accent)] [aspect-ratio:16/10]">
                    <ResponsiveCmsImage
                      src={imageUrl}
                      alt={member.name}
                      className="block h-full w-full min-w-0 object-cover object-center"
                      sizes="(min-width: 1024px) min(33vw, 440px), (min-width: 768px) min(50vw, 640px), 100vw"
                      loading={index < 3 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className={`${SECTION_CARD_TITLE_CLASS} mb-2 mt-0`}>
                      {member.name}
                    </h3>
                    <p className="font-[family-name:var(--font-family)] text-[13px] text-[var(--accent)] mb-2 mt-0">
                      {member.role}
                    </p>
                    <p className="font-[family-name:var(--font-family)] text-base text-[var(--text)] opacity-90 leading-relaxed m-0">
                      {member.bio}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center text-[var(--text)] opacity-90">
            <p>No team members added yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
