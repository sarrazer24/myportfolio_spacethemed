import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { getProjectMetadata } from "@/lib/project-metadata";
import { lektura } from "@/data/projects";

export const metadata = getProjectMetadata(lektura);

export default function LekturaPage() {
  return <ProjectDetailView project={lektura} />;
}
