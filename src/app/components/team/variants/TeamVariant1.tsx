/**
 * VARIANT 1: 4-column grid cards (design from variants/ TeamVariant0)
 * White cards, 16px radius, 220px image height, name/role/bio/certifications
 */

import React from "react";
import { useTeamData } from "../hooks/useTeamData";
import { getTeamMemberImageUrl } from "../utils/team-utils";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_CARD_TITLE_CLASS, SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import type { TeamVariantProps } from "../types";

export function TeamVariant1({ siteData }: TeamVariantProps) {
  const { teamMembers, teamPageTitle, teamPageSubtitle } = useTeamData(siteData);
  const sectionTitle = teamPageTitle || "Our Team";
  const sectionDescription = teamPageSubtitle || "";
  const styleVars = getSectionStyleVars(siteData.sectionTokens?.team);

  return (
    <section id="team" className="w-full py-8 md:py-10 mb-24 md:mb-32 lg:mb-40" style={{ ...styleVars, background: "var(--bg)" }}>
      <div className={`mx-auto w-full max-w-[1200px] ${CONTENT_PADDING_X}`}>
        <div className="text-center mb-12 md:mb-14">
          <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-2.5`}>
            {sectionTitle}
          </h2>
          {sectionDescription && (
            <p className="font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed max-w-[480px] mx-auto">
              {sectionDescription}
            </p>
          )}
        </div>

        {teamMembers.length > 0 ? (
          <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
            {teamMembers.map((member, index) => {
              const imageUrl = getTeamMemberImageUrl(member.imageUrl, index);
              const certifications = (member as { certifications?: string[] }).certifications ?? [];
              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-[#eef0f4] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.07)]"
                >
                  <ResponsiveCmsImage
                    src={imageUrl}
                    alt={member.name}
                    className="block w-full h-[220px] object-cover"
                    sizes="(min-width: 1024px) min(25vw, 320px), (min-width: 768px) min(33vw, 420px), 100vw"
                    loading={index < 3 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <div className="p-6">
                    <h3 className={`${SECTION_CARD_TITLE_CLASS} mb-1`}>
                      {member.name}
                    </h3>
                    <p className="font-[family-name:var(--font-family)] font-semibold text-[13px] text-[var(--accent)] mb-2.5">
                      {member.role}
                    </p>
                    <p className="font-[family-name:var(--font-family)] text-sm text-[var(--text)] opacity-90 leading-relaxed mb-3.5">
                      {member.bio}
                    </p>
                    {certifications.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {certifications.map((c) => (
                          <span
                            key={c}
                            className="font-semibold text-[11px] px-2 py-0.5 rounded text-[var(--accent)]"
                            style={{ background: "rgba(245,158,11,0.1)" }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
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
