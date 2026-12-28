import type { Project } from "./types";

export const evolutionaryPromptOptimization: Project = {
  title: "Evolutionary Prompt Optimization for LLM-Based Sentiment Analysis",
  slug: "evolutionary-prompt-optimization",
  subtitle: "Genetic Algorithms for Prompt Optimization",
  description:
    "An experimental study of genetic algorithms for optimizing natural-language prompts for LLM-based binary sentiment classification, with the model weights held fixed.",
  featured: false,
  category: "AI",
  tags: [
    "Python",
    "LLMs",
    "Genetic Algorithms",
    "Prompt Optimization",
    "Sentiment Analysis",
    "Reproducibility",
  ],
  github: "https://github.com/sarrazer24/evolutionary-prompt-optimization",
  detailSections: [
    {
      heading: "Objective",
      body:
        "This project investigates whether evolutionary optimization can find prompts that improve sentiment classification compared with manually written instructions. Rather than fine-tuning the model, it evolves natural-language prompts while keeping the classifier weights fixed.",
    },
    {
      heading: "Method",
      body:
        "The workflow establishes manual prompt baselines, generates an initial population of candidate prompts, and then evaluates prompts through selection, mutation, and crossover. The comparison includes eight manual prompts, 50 independently LLM-generated random prompts, and genetic algorithm runs across three seeds (42, 7, and 123).",
    },
    {
      heading: "Experimental setup",
      body:
        "The task is binary positive/negative sentiment classification on SST-2. The fixed model is Qwen/Qwen2.5-1.5B-Instruct at revision 989aa7980e4cf806f80c7fef2b1adb7bc71aa306, using Python, PyTorch, and Hugging Face Transformers on a Kaggle Tesla T4. The optimization split contains 1,000 examples and the validation split contains 13,468. The final test set remains untouched during optimization and is evaluated after it; no final test metrics are included here.",
    },
    {
      heading: "Results",
      body:
        "On the full validation split, GA seed 42 had the strongest reported result: macro F1 0.9331 and accuracy 0.9334. Its F1 improvement over the manual baseline was statistically significant by the reported McNemar exact binomial test (p=8.0×10−6). The other two GA seeds did not significantly outperform the manual baseline, showing substantial variation across seeds.",
      table: {
        head: [
          "Method",
          "Candidates / text evaluations",
          "Best prompt",
          "Optimization macro F1 (n=1,000)",
          "Validation macro F1 (N=13,468)",
          "Validation accuracy",
          "McNemar vs manual",
        ],
        rows: [
          ["Manual", "8 / 8,000", "baseline_criteria", "0.9364", "0.9262", "0.9269", "—"],
          ["Random", "50 / 50,000", "random_047", "0.9435", "0.9314", "0.9321", "p=0.00035 (significant)"],
          ["GA seed 42", "120 / 48,951", "Individual #44", "0.9434", "0.9331", "0.9334", "p=8.0×10−6 (significant)"],
          ["GA seed 7", "120 / 55,944", "Individual #38", "0.9415", "0.9260", "0.9263", "p=0.561 (not significant)"],
          ["GA seed 123", "120 / 58,941", "Individual #75", "0.9415", "0.9267", "0.9269", "p=0.712 (not significant)"],
        ],
      },
    },
    {
      heading: "Interpretation",
      body:
        "GA seed 42's validation macro F1 (0.9331) was higher than the best random prompt's (0.9314), but that pairwise difference was not statistically significant (p=0.272). Validation macro F1 across the three GA seeds ranged from 0.9260 to 0.9331, highlighting why multi-seed evaluation matters.",
    },
    {
      heading: "Evaluation and reproducibility",
      body:
        "Prompt optimization and validation use separate splits, while the final test set is kept untouched until after optimization. The repository records seeds, model configuration, decoding settings, and evaluation settings where possible. The project includes experiment notebooks, result directories, tests, and a model-integration smoke test.",
    },
  ],
};
