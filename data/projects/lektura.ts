import type { Project } from "./types";

export const lektura: Project = {
  title: "Lektura",
  slug: "lektura",
  subtitle: "AI-Powered Reading Platform",
  description:
    "A cozy online library for discovering books and remembering what you read. I rebuilt it as a lightweight web app with Gemini-generated quizzes for searched books, spaced review, and an in-browser summarizer for your own notes. A serverless function keeps the API key private and accepts only a book ID and language, limiting what visitors can feed the model. Live demo: https://lektura.vercel.app/",
  featured: true,
  category: "Web",
  tags: ["JavaScript", "Gemini API", "LLM", "NLP", "Serverless", "Vercel"],
  github: "https://github.com/sarrazer24/lektura",
};

export const lekturaReport = {
  overview:
    "Lektura is a web app for discovering books and retaining what you read. It combines book search, short summaries, quizzes and spaced review in a library-themed interface, with no account or database. This version is a from-scratch rebuild of an earlier Next.js prototype, designed to run on free tiers.",

  problem:
    "Readers often forget much of a book soon after finishing it. Lektura uses active recall (answering questions) and spaced repetition (seeing them again later) to counter that.",

  goals: [
    "Quiz readers on books beyond a fixed catalog",
    "Keep the API key off the client",
    "Stay usable without AI for studying pasted text",
    "Deploy for free with no build step",
  ],

  architecture: [
    { component: "Frontend", detail: "HTML, CSS and vanilla JavaScript with hash-based routing" },
    { component: "Serverless API", detail: "A Vercel function (api/quiz.js) that fetches book data and calls Gemini" },
    { component: "Book data", detail: "Open Library for search, descriptions and covers" },
    { component: "Storage", detail: "localStorage for the shelf, review cards, cover IDs and an optional user API key" },
  ],

  aiPipeline: [
    "The browser sends only an Open Library work ID and a language (English, French or Arabic).",
    "The server validates the ID, then fetches title, authors and up to 3,000 characters of description.",
    "Gemini (gemini-3.5-flash-lite) is asked for JSON: a summary, three key ideas and six multiple-choice questions about the book's content.",
    "The model is instructed to decline books it does not reliably know.",
    "Malformed questions are filtered out, and successful responses are cached on the CDN for up to 30 days.",
  ],

  offlineNlp: [
    "Sentences are scored by the frequency of their words, normalized by the square root of sentence length.",
    "The five highest-scoring sentences form an extractive summary, kept in their original order.",
    "Fill-in-the-blank questions hide a frequent keyword, with two other keywords as distractors.",
    "Stopword filtering covers a small English and French list.",
  ],

  learningSystem: {
    spacedRepetition:
      "A Leitner-style schedule: successive correct answers move a question through 1, 3, 7, 14 and 30 days. A wrong answer resets it and makes it due immediately. A review session holds up to 10 due questions.",
    recommendations:
      "Curated books are ranked by the number of tags they share with books on the shelf, and up to three are suggested.",
  },

  security: [
    "The server API key is stored as an environment variable.",
    "Visitors cannot submit free-form prompts to the server endpoint.",
    "External book data is labelled untrusted in the prompt, which reduces but does not eliminate prompt-injection risk.",
    "External and model-generated text is escaped before being inserted into the page.",
  ],

  interface: [
    "Books stand on wooden shelves and open from their shelf position using the Web Animations API and CSS 3D transforms.",
    "The open book is a native dialog element; phones get a single-page layout.",
    "Reduced-motion preferences are respected, and missing covers fall back to a titled cloth binding.",
  ],

  challenges: [
    {
      challenge: "The cover appeared mirrored after the book opened.",
      solution: "Animating opacity on a 3D element flattened it, so the fade was limited to the phone layout.",
    },
    {
      challenge: "A public AI demo risks exposing the key or being used as an open prompt proxy.",
      solution: "The call moved to a serverless function that accepts only a validated book ID and a language.",
    },
  ],

  limitations: [
    "No formal evaluation of quiz accuracy or summary quality yet.",
    "AI output can be wrong, particularly for lesser-known books.",
    "No application-level rate limiting.",
    "Progress does not sync across devices.",
  ],

  futureWork: [
    "Measure question accuracy on a fixed set of well-known and obscure books",
    "Ground questions in retrieved book text where it is legally available",
    "Add rate limiting and schema validation for model output",
    "Add accounts for cross-device sync",
  ],
};