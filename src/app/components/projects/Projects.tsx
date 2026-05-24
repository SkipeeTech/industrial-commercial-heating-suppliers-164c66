/**
 * Main Projects component - single variant for now
 */

import React from "react";
import { ProjectsVariant0 } from "./variants/ProjectsVariant0";
import type { ProjectsProps } from "./types";

export function Projects({ siteData }: ProjectsProps) {
  return <ProjectsVariant0 siteData={siteData} />;
}

export default Projects;
