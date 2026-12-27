import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { getProjectMetadata } from "@/lib/project-metadata";
import { arfa } from "@/data/projects";

export const metadata = getProjectMetadata(arfa);

export default function ArfaPage() {
  return <ProjectDetailView project={arfa} />;
}
