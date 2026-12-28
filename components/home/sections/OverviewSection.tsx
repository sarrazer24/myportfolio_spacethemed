import { experience, researchInterests } from "@/data/portfolio"
import LatestNoteSection from "@/components/home/sections/LatestNoteSection"

type OverviewSectionProps = {
  latestPost?: {
    slug: string
    title: string
    summary: string
  }
}

export default function OverviewSection({ latestPost }: OverviewSectionProps) {
  return (
    <section className="grid items-start gap-4 py-4 md:grid-cols-2 lg:grid-cols-3">
      <div className="rounded-xl border border-cocoa-700/15 bg-white/45 p-4 dark:bg-white/[0.04]">
        <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-cocoa-600">
          Experience
        </p>
        <div className="space-y-4">
          {experience.map((item) => (
            <div key={`${item.organization}-${item.period}`} className="border-l border-cocoa-500/30 pl-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cocoa-600">
                {item.period}
              </p>
              <h2 className="mt-1 text-base font-semibold leading-snug text-gray-900 dark:text-gray-100">
                {item.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {item.organization}
              </p>
              {item.detail && (
                <p className="mt-2 text-sm font-medium leading-relaxed text-gray-700 dark:text-gray-300">
                  {item.detail}
                </p>
              )}
              {item.bullets && (
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid content-start gap-4">
        <div className="rounded-xl border border-cocoa-700/15 bg-white/45 p-4 dark:bg-white/[0.04]">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cocoa-600">
            What I’m exploring
          </p>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            I test whether hidden instructions can hijack tool-using agents and
            compare simple defenses. I’ve also reproduced REINS SAE steering
            on Qwen3.5-2B-Base using free Kaggle GPUs and pre-registered
            criteria. I’m exploring how internal model features connect to
            behavior.
          </p>
        </div>
        <LatestNoteSection latestPost={latestPost} />
      </div>

      <div className="rounded-xl border border-cocoa-700/15 bg-white/45 p-4 dark:bg-white/[0.04]">
        <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-cocoa-600">
          Research interests
        </p>
        <div className="grid gap-2">
          {researchInterests.map((interest) => (
            <article key={interest.title} className="border-b border-cocoa-700/15 pb-2 last:border-b-0">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {interest.title}
              </h3>
              {interest.description && (
                <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {interest.description}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
