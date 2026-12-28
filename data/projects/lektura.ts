import type { Project } from "./types";

export const lektura: Project = {
  title: "Lektura",
  slug: "lektura",
  subtitle: "AI-Powered Reading Platform",
  description:
    "A cozy online library for discovering books and remembering what you read. I rebuilt it as a lightweight web app with Gemini-generated quizzes for searched books, spaced review, and an in-browser summarizer for your own notes. A serverless function keeps the API key private and accepts only a book ID and language, limiting what visitors can feed the model.",
  featured: true,
  category: "Web",
  tags: ["JavaScript", "Gemini API", "LLM", "NLP", "Serverless", "Vercel"],
  github: "https://github.com/sarrazer24/lektura",
  links: [{ label: "Live demo", href: "https://lektura.vercel.app/" }],
  detailSections: [
    {
      heading: "Overview",
      body:
        "Lektura is a web app for discovering books and retaining what you read. It combines book search, short summaries, quizzes and spaced review in a library-themed interface, with no account or database. This version is a from-scratch rebuild of an earlier Next.js prototype, designed to run on free tiers.\n\nReaders often forget much of a book soon after finishing it. Lektura uses active recall and spaced repetition to help them remember.",
    },
    {
      heading: "Architecture",
      body:
        "Frontend: HTML, CSS and vanilla JavaScript with hash-based routing.\nServerless API: a Vercel function (api/quiz.js) fetches book data and calls Gemini.\nBook data: Open Library provides search results, descriptions and covers.\nStorage: localStorage keeps the shelf, review cards, cover IDs and an optional user API key.",
    },
    {
      heading: "AI quiz pipeline",
      body:
        "The browser sends only an Open Library work ID and a language (English, French or Arabic). The server validates the ID, then fetches the title, authors and up to 3,000 characters of description. Gemini (gemini-3.5-flash-lite) is asked for a summary, three key ideas and six multiple-choice questions. The model is instructed to decline books it does not reliably know; malformed questions are filtered out, and successful responses are cached on the CDN for up to 30 days.",
    },
    {
      heading: "Offline study and learning",
      body:
        "The in-browser summarizer scores sentences by word frequency, normalized by the square root of sentence length, then keeps the five highest-scoring sentences in their original order. Fill-in-the-blank questions hide a frequent keyword and use two other keywords as distractors; stopword filtering covers a small English and French list.\n\nA Leitner-style schedule moves questions through 1, 3, 7, 14 and 30 days after successive correct answers. A wrong answer resets a question to due immediately, and a review session holds up to 10 due questions. Curated books are recommended by shared tags, with up to three suggestions.",
    },
    {
      heading: "Interface",
      body:
        "Books stand on wooden shelves and open from their shelf position using the Web Animations API and CSS 3D transforms. The open book uses a native dialog element, while phones get a single-page layout. Reduced-motion preferences are respected, and missing covers fall back to a titled cloth binding.",
    },
    {
      heading: "Security",
      body:
        "The server API key is stored as an environment variable, and visitors cannot submit free-form prompts to the server endpoint. External book data is labelled untrusted in the prompt, which reduces but does not eliminate prompt-injection risk. External and model-generated text is escaped before being inserted into the page.",
    },
    {
      heading: "Challenges and tradeoffs",
      body:
        "The cover appeared mirrored after the book opened. Animating opacity on a 3D element flattened it, so the fade was limited to the phone layout.\n\nA public AI demo risks exposing the key or becoming an open prompt proxy. The call moved to a serverless function that accepts only a validated book ID and a language.\n\nCurrent limitations include no formal evaluation of quiz accuracy or summary quality, potentially incorrect AI output for lesser-known books, no application-level rate limiting and no cross-device progress sync. Future work includes question-quality evaluation, grounding in legally available book text, rate limiting, schema validation and accounts for sync.",
    },
  ],
};