export type { Project, ProjectCategory } from "./types";

export { gensign } from "./gensign";
export { smartNotesGenerator } from "./smart-notes-generator";
export { aiColorization } from "./ai-colorization";
export { lektura } from "./lektura";
export { f1Simulator } from "./f1-simulator";
export { bloomAndCare } from "./bloom-and-care";
export { educare } from "./educare";
export { arfa } from "./arfa";
export { jobSkillsGapAnalysis } from "./job-skills-gap-analysis";
export { indirectPromptInjection } from "./indirect-prompt-injection";
export { reinsMini } from "./reins-mini";
export { evolutionaryPromptOptimization } from "./evolutionary-prompt-optimization";

import { evolutionaryPromptOptimization } from "./evolutionary-prompt-optimization";
import { aiColorization } from "./ai-colorization";
import { arfa } from "./arfa";
import { bloomAndCare } from "./bloom-and-care";
import { educare } from "./educare";
import { f1Simulator } from "./f1-simulator";
import { gensign } from "./gensign";
import { jobSkillsGapAnalysis } from "./job-skills-gap-analysis";
import { lektura } from "./lektura";
import { smartNotesGenerator } from "./smart-notes-generator";
import { deepGuard } from "./deepguard";
import { indirectPromptInjection } from "./indirect-prompt-injection";
import { reinsMini } from "./reins-mini";

export const projects = [
  indirectPromptInjection,
  reinsMini,
  evolutionaryPromptOptimization,
  gensign,
  deepGuard,
  smartNotesGenerator,
  aiColorization,
  lektura,
  f1Simulator,
  jobSkillsGapAnalysis,
  bloomAndCare,
  educare,
  arfa,
];
