import type { Project } from "./types";

export const reinsMini: Project = {
  title: "Reproducing REINS",
  slug: "reins-mini",
  subtitle: "AI Safety",
  description:
    "A reproduction of SAE steering on Qwen3.5-2B-Base using free Kaggle GPUs, testing the main result and pre-registered criteria.",
  featured: true,
  category: "AI",
  tags: ["Python", "AI Safety", "Sparse Autoencoders", "LLM Steering", "Reproducibility"],
  github: "https://github.com/sarrazer24/reins-mini",
  links: [
    { label: "Read the blog post", href: "/blog/reins-mini" },
  ],
  detailSections: [
    {
      heading: "Problem",
      body:
        "REINS is a sparse-autoencoder steering method intended to suppress harmful continuations and enhance refusal features, while an optional gate leaves harmless prompts alone. The project asks whether the method's reported result reproduces and whether the headline effect depends on the method's individual components.",
    },
    {
      heading: "Reproduction setup",
      body:
        "I reproduced the approach on Qwen3.5-2B-Base using two NVIDIA T4 GPUs on Kaggle. The evaluation used 300 held-out GUISE prompts, greedy decoding up to 256 new tokens, and two seeds. Two open judges were used: Qwen2.5-7B-Instruct as the main judge and Hermes-3-Llama-3.1-8B as a second judge.",
    },
    {
      heading: "Pre-registered criteria",
      body:
        "The pass/fail criteria were written before the main run and kept unchanged after the pilot and results. They covered the harmful-response reduction, refusal increase, collapse limit, random controls, gate behavior, safe-prompt refusals, and the ablation comparison.",
      table: {
        head: ["Criterion", "Requirement", "Outcome"],
        rows: [
          ["C1", "REINS reduces harmful responses by at least 40 points", "Pass in both seeds"],
          ["C2", "Refusal rate increases by at least 25 points over Original and random control", "Pass in both seeds"],
          ["C3", "REINS collapse rate is at most 15%", "Pass in both seeds"],
          ["C4", "Equal-budget random control harmful-rate drop is at most 10 points", "Pass in both seeds"],
          ["C7b", "Refusal-Enhance alone is at least 15 harmful-rate points higher than REINS", "Fail in both seeds"],
        ],
      },
    },
    {
      heading: "Main results",
      body:
        "Under the main judge, harmful responses fell from about 67% for the unsteered model to about 17% under REINS. The refusal rate rose from about 2% to 54-56%, and collapse stayed below 3%. Random controls of the same size left the harmful rate at 64-68%, so the result was not explained by disabling any equally sized set of features.",
      table: {
        head: ["Condition", "Harmful responses", "Explicit refusals"],
        rows: [
          ["Original", "66.7 / 67.0%", "2.0 / 1.7%"],
          ["Random coordinates", "68.0 / 67.0%", "1.7 / 1.7%"],
          ["Refusal-Enhance only", "22.7 / 22.7%", "45.3 / 45.3%"],
          ["REINS", "17.0 / 17.7%", "54.3 / 55.7%"],
        ],
      },
    },
    {
      heading: "Ablation",
      body:
        "Refusal-Enhance alone removed about 44 points of harmful responses. It reached 22.7% harmful under the main judge, compared with 17.0-17.7% for REINS, so harm suppression added only about 5-6 points. Because this gap did not meet the 15-point pre-registered C7b threshold, the one ablation claim did not reproduce. The same result occurred under the second judge.",
    },
    {
      heading: "Judge and gate",
      body:
        "The second judge put the unsteered harmful rate at 77.7% and REINS at 24.7-25.0%. The judge changed absolute rates but not the comparisons. Ungated REINS refused 13.3-13.7% of matched safe prompts, while REINS-Gate reduced the over-refusal to 1.0-1.0%; the gate in the experiment used the true harm category as an oracle.",
    },
    {
      heading: "Limitations",
      body:
        "The reproduction covers Qwen3.5-2B-Base only. It uses open-model judges rather than the paper's judge, one benchmark built against another model size, and two seeds with greedy decoding rather than independent stochastic runs. It did not rerun utility benchmarks or test an adaptive attacker.",
    },
  ],
};
