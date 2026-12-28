import Link from "next/link"
import { ArrowRight } from "lucide-react"

type LatestPost = {
  slug: string
  title: string
  summary: string
}

type LatestNoteSectionProps = {
  latestPost?: LatestPost
}

export default function LatestNoteSection({ latestPost }: LatestNoteSectionProps) {
  return (
    <section className="rounded-xl border border-cocoa-700/15 bg-white/45 p-4 dark:bg-white/[0.04]">
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cocoa-600">
          Latest note
        </p>
        <h2 className="mt-3 text-base font-semibold leading-snug text-gray-900 dark:text-gray-100">
          {latestPost?.title ?? "Writing on AI, engineering, and creative work"}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          {latestPost?.summary ?? "Thoughts on experiments, technical learning, and creative engineering."}
        </p>
      </div>
      <Link
        href={latestPost ? `/blog/${latestPost.slug}` : "/blog"}
        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cocoa-700 hover:text-cocoa-900"
      >
        {latestPost ? "Read article" : "Explore blog"}
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </section>
  )
}
