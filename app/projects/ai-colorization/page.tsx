import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { getProjectMetadata } from "@/lib/project-metadata";
import { aiColorization } from "@/data/projects";

export const metadata = getProjectMetadata(aiColorization);

export default function AiColorizationPage() {
  return <ProjectDetailView project={aiColorization} />;
}
