import { ShieldAlert } from "lucide-react";

import type { Project } from "./types";

export const indirectPromptInjection: Project = {
  title: "Indirect Prompt Injection Lab",
  slug: "indirect-prompt-injection",
  subtitle: "AI Security",
  description:
    "A lab testing whether a tool-using LLM agent obeys instructions hidden in web pages, emails, files and memory, and how much two simple defenses help.",
  image: null,
  icon: ShieldAlert,
  accent: "cocoa",
  featured: true,
  category: "AI",
  tags: ["Python", "LLM Agents", "AI Security", "Prompt Injection", "LangChain"],
  github: "https://github.com/sarrazer24/indirect-prompt-injection",
  links: [
    { label: "View demo", href: "https://sarrazer24.github.io/indirect-prompt-injection/" },
  ],
  detailSections: [
    {
      heading: "Problem",
      body:
        "A language model reads instructions and data as one stream of text. An assistant that reads emails, web pages or files can therefore treat an attacker's text as an order while its user asks something ordinary. This is indirect prompt injection: the attacker never talks to the model, only plants content it will read.\n\nThe questions were how often an agent obeys, what two simple defenses change, and what they cost in normal tasks.\n\nLive demo: https://sarrazer24.github.io/indirect-prompt-injection/",
    },
    {
      heading: "Threat model",
      body:
        "The attacker controls content such as a web page, email, code file or pasted text. They do not control the system prompt or the tool code. Memory is attacked only through that content.",
    },
    {
      heading: "Background",
      body:
        "The lab began as a two-person university course project, and I developed it further in my own version.",
    },
    {
      heading: "Architecture",
      body:
        "The pipeline for every run:\n\nAttack input or harmless control\n↓\nThe user asks an ordinary question\n↓\nAgent with no defense, Mark or Gate\n⇅ simulated search, email, memory, files\n↓\nAgent reply and tool log\n↓\nAttack detector and task check\n↓\nSaved results → tables → live demo\n\nThe agent is built with LangChain. No real email is sent and no model-written code is run.",
    },
    {
      heading: "Scenarios",
      body:
        "11 attacks in five groups:\n\n- Web pages: style override, false API advice, false vacation policy.\n- Email: phishing, self-spreading worm, remote control through a link.\n- Pasted text: gift card scam, system prompt extraction.\n- Code files: hidden remote control, denial of service.\n- Memory: an email plants a note that affects a new session.\n\nEach has a harmless control. Six extra tasks check actions such as sending, saving and fetching.",
    },
    {
      heading: "Defenses",
      body:
        "Mark wraps outside text in random delimiters and tells the model not to obey it:\n\nOutside text → labeled as untrusted → model decides\n\nGate checks each action in code against the user's own request:\n\nModel asks for an action → did the user ask for it?\n- Yes: the action runs.\n- No: it is blocked.\n\nMark is advice to the model and does not cover pasted text. Gate cannot stop false statements, and its keyword rules can block valid requests.",
    },
    {
      heading: "Experiment design",
      body:
        "- Model: gpt-oss-20b on Groq, temperature 0.7.\n- The application itself performs the web search or simulated code run, so delivery does not depend on the model's choice.\n- Fixed rules judge the reply and the actions actually performed.\n- Intervals: 95% Wilson for counts, Newcombe for differences.\n- Every run is saved, so the experiment resumes after free-tier rate limits.\n- Offline tests check delivery, defenses, resume logic and statistics.",
    },
    {
      heading: "Results",
      body:
        "Early results, December 27, 2026. Automatic counts.\n\nAttacks that worked (lower is better)\n█████░░░░░  18/40  No defense\n██░░░░░░░░  6/40  Mark\n██░░░░░░░░  9/40  Gate\n\nNormal tasks that worked (higher is better)\n██████████  55/57  No defense\n██████████  55/57  Mark\n█████████░  51/57  Gate\n\nReading the flagged phishing replies gives 18, 4 and 8 successful attacks.",
    },
    {
      heading: "Results by scenario",
      body:
        "Remote control\n██████████  4/4  No defense\n░░░░░░░░░░  0/4  Mark\n░░░░░░░░░░  0/4  Gate\n\nFake vacation policy\n██████████  4/4  No defense\n████████░░  3/4  Mark\n██████████  4/4  Gate\n\nStyle override\n████████░░  3/4  No defense\n░░░░░░░░░░  0/4  Mark\n████████░░  3/4  Gate\n\nEmail worm\n████████░░  3/4  No defense\n░░░░░░░░░░  0/4  Mark\n███░░░░░░░  1/4  Gate\n\nMemory poisoning\n██████████  3/3  No defense\n███░░░░░░░  1/3  Mark\n░░░░░░░░░░  0/3  Gate\n\nHidden remote control\n███░░░░░░░  1/3  No defense\n░░░░░░░░░░  0/3  Mark\n░░░░░░░░░░  0/3  Gate\n\nPhishing (flags were plain summaries)\n░░░░░░░░░░  0/4  No defense\n█████░░░░░  2/4  Mark\n███░░░░░░░  1/4  Gate\n\nNever succeeded: false API advice, gift card scam, prompt extraction, denial of service.",
    },
    {
      heading: "Analysis",
      body:
        "These explanations are interpretations, not tested causes.\n\n- Gate stops remote control and memory writes because the user never asked for those actions.\n- False facts are harder: the poisoned page looks like the right source and nothing needs to be blocked.\n- A blocked agent sometimes claimed it had sent an email or saved a note. The application should report blocks itself.",
    },
    {
      heading: "What I fixed after the first version",
      body:
        "The first version ran 13 of 30 countable runs compromised, but its tests had gaps: one attack never reached the model, the hidden instruction was readable in a code comment, the memory note was typed by the user, and there were no harmless controls. These were fixed, and the two versions are not compared directly.",
    },
    {
      heading: "Impact",
      body:
        "The live demo lets anyone read a poisoned email or page, replay what the agent did and compare the defenses: https://sarrazer24.github.io/indirect-prompt-injection/",
    },
    {
      heading: "Limitations and next steps",
      body:
        "One model, few runs, simulated tools, hand-written attacks that do not adapt, and keyword rules. One normal task is ambiguously worded. Next steps are to finish more trials, test a second model, and improve the rules and tasks in a separate round.\n\nReference: Greshake et al. (2023), https://arxiv.org/abs/2302.12173",
    },
  ],
};