import type { Metadata } from "next"
import SiteShell from "@/components/layout/SiteShell"
import ProjectsSection from "@/components/projects/ProjectsSection"

export const metadata: Metadata = {
  title: "Projects - Khayra Sarra Zerguerras",
  description: "AI, data science, web, and mobile projects by Khayra Sarra Zerguerras.",
}

export default function ProjectsPage() {
  return <SiteShell><ProjectsSection /></SiteShell>
}
