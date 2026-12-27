import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { getProjectMetadata } from "@/lib/project-metadata";
import { projects } from "@/data/projects";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type ProjectRouteParams = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProjectRouteParams): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return getProjectMetadata(project);
}

export default async function ProjectDetailPage({ params }: ProjectRouteParams) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} />;
}
