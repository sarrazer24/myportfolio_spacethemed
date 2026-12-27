import ProjectDetailView from "@/components/projects/ProjectDetailView";
import { getProjectMetadata } from "@/lib/project-metadata";
import { jobSkillsGapAnalysis } from "@/data/projects";

export const metadata = getProjectMetadata(jobSkillsGapAnalysis);

export default function JobSkillsGapAnalysisPage() {
  return <ProjectDetailView project={jobSkillsGapAnalysis} />;
}
