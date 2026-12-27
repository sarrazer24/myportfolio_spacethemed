import Link from "next/link"
import { ArrowRight } from "lucide-react"
import {
  gensign,
  indirectPromptInjection,
  reinsMini,
  type Project,
} from "@/data/projects"

const featuredProjects = [indirectPromptInjection, reinsMini, gensign]

function getAttackSuccessDescription(project: Project) {
  const chart = project.detailSections
    ?.find((section) => section.heading === "Results")
    ?.chart?.find((chart) => chart.title === "Attacks that worked (lower is better)")

  if (!chart) return project.description

  const values = new Map(chart.bars.map((bar) => [bar.label, bar]))
  const noDefense = values.get("No defense")
  const mark = values.get("Mark")
  const gate = values.get("Gate")

  if (!noDefense || !mark || !gate) return project.description

  return `In an early single-model study, detected attack success was ${noDefense.value}/${noDefense.total} with no defense, ${mark.value}/${mark.total} with delimiting and ${gate.value}/${gate.total} with a tool gate.`
}

function getCardDescription(project: Project) {
  if (project.slug === indirectPromptInjection.slug) {
    return getAttackSuccessDescription(project)
  }

  return project.description
}

export default function ProjectsSection() {
  return (
    <section className="border-t border-cocoa-700/20 py-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cocoa-600">
            Selected work
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-gray-900">AI, data, and dependable systems</h2>
        </div>
        <Link href="/projects" className="text-xs font-semibold text-cocoa-700 hover:text-cocoa-900">
          Explore all projects <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {featuredProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="rounded-xl border border-cocoa-700/15 bg-white/45 p-4 transition-colors hover:border-cocoa-500/50 hover:bg-white/70 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]"
          >
            <h3 className="text-sm font-semibold text-gray-900">{project.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-600">{getCardDescription(project)}</p>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-cocoa-600">
              {project.tags.slice(0, 3).join(" · ")}
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}
