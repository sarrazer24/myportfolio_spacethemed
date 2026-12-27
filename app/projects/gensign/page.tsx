import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { getProjectMetadata } from "@/lib/project-metadata";
import { gensign } from "@/data/projects";

export const metadata = getProjectMetadata(gensign);

export default function GenSignPage() {
  return <ProjectDetailView project={gensign} />;
}

