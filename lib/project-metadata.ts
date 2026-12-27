import type { Metadata } from "next";

import type { Project } from "@/data/projects";

export function getProjectMetadata(project: Project): Metadata {
  return {
    title: `${project.title} - Khayra Sarra Zerguerras`,
    description: project.description,
  };
}
