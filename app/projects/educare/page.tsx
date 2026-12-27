import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { getProjectMetadata } from "@/lib/project-metadata";
import { educare } from "@/data/projects";

export const metadata = getProjectMetadata(educare);

export default function EducarePage() {
  return <ProjectDetailView project={educare} />;
}
