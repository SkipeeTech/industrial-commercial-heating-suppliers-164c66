/**
 * Projects section - single simple variant: grid of project cards
 */

import React from "react";
import { useProjectsData } from "../hooks/useProjectsData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_CARD_TITLE_CLASS, SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import { resolveScrapedImageUrl } from "../../../utils/scraped-image-url";
import type { ProjectsVariantProps } from "../types";

export function ProjectsVariant0({ siteData }: ProjectsVariantProps) {
  const {
    projects,
    projectsSectionTitle,
    projectsSectionSubtitle,
  } = useProjectsData(siteData);

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.projects);

  return (
    <section id="projects" className="w-full bg-[var(--bg)] py-8 md:py-10 mb-0" style={{ ...styleVars, background: "var(--bg)" }}>
      <div className={`mx-auto w-full ${CONTENT_PADDING_X}`}>
        <div className="mx-auto mb-6 md:mb-16 max-w-3xl text-center">
          <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>
            {projectsSectionTitle || "Our Projects"}
          </h2>
          {projectsSectionSubtitle && (
            <p className="font-[family-name:var(--font-family)] text-lg text-[var(--text)] opacity-90 leading-relaxed">
              {projectsSectionSubtitle}
            </p>
          )}
        </div>

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              const projectImage = resolveScrapedImageUrl(project.imageUrl, "below");
              return (
                <div
                  key={project.id ?? index}
                  className="flex flex-col overflow-hidden rounded-none shadow-md transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                  style={{ backgroundColor: "color-mix(in srgb, var(--bg) 88%, rgba(255,255,255,0.15))" }}
                >
                  {projectImage ? (
                    <div className="overflow-hidden border-b-4 border-b-[var(--accent)] [aspect-ratio:16/10]">
                      <ResponsiveCmsImage
                        src={projectImage}
                        alt={project.title}
                        className="block h-full w-full min-w-0 object-cover object-center"
                        sizes="(min-width: 1024px) min(33vw, 440px), (min-width: 768px) min(50vw, 640px), 100vw"
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-6 gap-1">
                    <h3 className={`${SECTION_CARD_TITLE_CLASS} leading-tight line-clamp-2`}>
                      {project.title}
                    </h3>

                    {(project.category || project.location || project.completedDate) && (
                      <p className="font-[family-name:var(--font-family)] text-[13px] text-[var(--accent)] mb-0">
                        {[
                          project.category,
                          project.location,
                          project.completedDate ? `Completed ${project.completedDate}` : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                    {project.description && (
                      <p className="font-[family-name:var(--font-family)] text-base text-[var(--text)] opacity-90 leading-relaxed m-0">
                        {project.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center text-[var(--text)] opacity-90">
            <p>No projects added yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
