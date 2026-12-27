
import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import { postCategories } from "@/data/post-categories"
import type { PostCategory } from "@/data/post-categories"

const DIR = path.join(process.cwd(), "content", "posts")

export { postCategories }
export type { PostCategory }

export type Post = {
  slug: string
  title: string
  date: string
  summary: string
  category: Exclude<PostCategory, "All">
  tags: string[]
  platform: string
  externalUrl?: string
  content?: string
}

const registry: Omit<Post, "content">[] = [

  {
  slug: "indirect-prompt-injection",
  title: "Can an email give your AI assistant orders?",
  summary: "What I read, built and learned while testing indirect prompt injection on a tool-using agent.",
  date: "2026-12-27",
  category: "Tech & AI",
  tags: [
    "Indirect Prompt Injection",
    "AI Safety",
    "LLM Agents",
    "Security"
  ],
  platform: "Portfolio",
},
  {
  slug: "reins-mini",
  title: "Can You Steer a Language Model Into Refusing? Reproducing REINS",
  summary: "I reproduce REINS, a sparse-autoencoder steering method for safety, on a small open model with free GPUs, to test its claims, its metrics, and what it means for AI safety.",
  date: "2026-11-20",
  category: "Tech & AI",
  tags: [
    "AI Safety",
    "Sparse Autoencoders",
    "LLM Steering",
    "Paper Reproduction",
    "LLM Evaluation"
  ],
  platform: "Portfolio",
},
  {
    slug: "art-of-looking-up",
    title: "The Art of Looking Up, and Forgetting to Look Within",
    summary: "A reflection inspired by Vision and his search for humanity, exploring why we put people on pedestals, underestimate our own potential, and sometimes forget to look within.",
    date: "2026-11-17",
    category: "Life & Vlogs",
    tags: [
      "Marvel",
      "Vision",
      "Philosophy",
      "Personal Growth",
      "Identity",
      "Self-Reflection"
    ],
    platform: "Portfolio",
  },

  {
    slug: "beyond-the-black-box-mechanistic-interpretability",
    title: "Beyond the Black Box curtains: What Is Actually Happening Inside an AI Model?",
    summary: "An introduction to mechanistic interpretability, exploring how neural networks represent information, form computational circuits, and why understanding their inner workings matters for AI safety.",
    date: "2026-10-16",
    category: "Tech & AI",
    tags: [
      "Mechanistic Interpretability",
      "Neural Networks",
      "LLMs",
      "AI Safety",
      "Interpretability"
    ],
    platform: "Portfolio",
  },

  {
    slug: "cbus-reproduction-budget",
    title: "Can an LLM Act Like a 5th Grader? Reproducing CBUS",
    summary: "I reproduce CBUS, a cognitively bounded LLM user simulator, to test its metrics, capacity limits, and AI safety implications.",
    date: "2026-11-13",
    category: "Tech & AI",
    tags: [
      "LLMs",
      "User Simulation",
      "Paper Reproduction",
      "Reproducibility",
      "AI Safety",
      "Evaluation"
    ],
    platform: "Portfolio",
  },

  {
    slug: "gpi-gridworld-multiseed",
    title: "Generalized Policy Iteration in a Tiny GridWorld: Comparing Two Q-Learning Update Schedules",
    summary: "A multi-seed GridWorld experiment exploring how interleaved and alternating-batch Q-learning schedules combine value updates and policy improvement.",
    date: "2026-11-03",
    category: "Tech & AI",
    tags: [
      "Reinforcement Learning",
      "Generalized Policy Iteration",
      "Q-Learning",
      "GridWorld"
    ],
    platform: "Portfolio",
  },

  {
    slug: "navigation-as-video-generation",
    title: "Don't Predict the Action, Imagine the Future: Navigation as Video Generation",
    summary: "How ImagiNav lets a robot learn to navigate from 33 minutes of smartphone footage, and what the results do and don't prove.",
    date: "2026-10-31",
    category: "Tech & AI",
    tags: [
      "Robotics",
      "Video Generation",
      "Vision-Language Navigation",
      "Paper Review"
    ],
    platform: "Portfolio",
  },

  {
    slug: "white-box-testing-looking-inside",
    title: "White-Box Testing: Looking Inside the System",
    summary: "What actually happens behind the scenes of software testing? And why does this matter for AI systems?",
    date: "2026-10-06",
    category: "Tech & AI",
    tags: [
      "Software Testing",
      "LLMs",
      "AI Safety"
    ],
    platform: "Substack",
    externalUrl: "https://sarrazer.substack.com/p/white-box-testing-looking-inside",
  },

  {
    slug: "the-average-of-two-signs-is-not-a-sign",
    title: "The Average of Two Signs Is Not a Sign: Building a Text-to-ASL Generator with Diffusion Models",
    summary: "How we built GenSign, an AI that turns text into American Sign Language video, and why averaging breaks sign language generation.",
    date: "2026-07-09",
    category: "Tech & AI",
    tags: [
      "Sign Language Generation",
      "ASL",
      "Diffusion Models",
      "GenSign"
    ],
    platform: "Portfolio",
  },
]

function getContent(slug: string) {
  const file = path.join(DIR, `${slug}.mdx`)
  if (!fs.existsSync(file)) return undefined
  return matter(fs.readFileSync(file, "utf8")).content
}

export function getPosts(): Post[] {
  return registry
    .map((post) => ({ ...post, content: getContent(post.slug) }))
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug)
}
