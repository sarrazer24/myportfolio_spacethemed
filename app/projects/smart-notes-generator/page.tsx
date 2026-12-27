import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { getProjectMetadata } from "@/lib/project-metadata";
import { smartNotesGenerator } from "@/data/projects";

export const metadata = getProjectMetadata(smartNotesGenerator);

export default function SmartNotesGeneratorPage() {
  return <ProjectDetailView project={smartNotesGenerator} />;
}
