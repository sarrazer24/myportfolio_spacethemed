import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { getProjectMetadata } from "@/lib/project-metadata";
import { f1Simulator } from "@/data/projects";

export const metadata = getProjectMetadata(f1Simulator);

export default function F1SimulatorPage() {
  return <ProjectDetailView project={f1Simulator} />;
}
