import type { Project, ProjectDetailSection } from "@/data/projects/types";

export function getDefaultProjectDetailSections(
  project: Project,
): ProjectDetailSection[] {
  return [
    {
      heading: "Problem",
      body: `This project focused on solving a real-world challenge around ${project.category.toLowerCase()} systems, combining user needs, technical constraints, and practical delivery requirements into a working product or research prototype.`,
    },
    {
      heading: "Approach",
      body: `I designed and built the solution using ${project.tags.join(", ")}, balancing product thinking, system architecture, and iterative experimentation to turn the idea into a usable outcome.`,
    },
    {
      heading: "Impact",
      body: "The result is a project that demonstrates applied software engineering, AI/data-driven problem solving, and a strong focus on user value, maintainability, and measurable outcomes.",
    },
  ];
}
