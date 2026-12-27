import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { getProjectMetadata } from "@/lib/project-metadata";
import { bloomAndCare } from "@/data/projects";

export const metadata = getProjectMetadata(bloomAndCare);

export default function BloomAndCarePage() {
  return <ProjectDetailView project={bloomAndCare} />;
}
