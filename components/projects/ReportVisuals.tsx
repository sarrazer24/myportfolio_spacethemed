import type { ProjectDetailSection } from "@/data/projects/types";

export default function ReportVisuals({
  section,
}: {
  section: ProjectDetailSection;
}) {
  const flow = section.flow;
  const charts = section.chart;
  const table = section.table;

  if (!flow && !charts && !table) {
    return null;
  }

  return (
    <div className="mt-6 space-y-5">
      {flow && (
        <div className="flex flex-col items-center">
          {flow.map((step, index) => (
            <div key={step} className="flex w-full flex-col items-center">
              <div className="w-full max-w-xl rounded-xl border border-cocoa-500/30 bg-gray-950/50 px-4 py-3 text-center text-sm text-gray-200">
                {step}
              </div>
              {index < flow.length - 1 && (
                <span aria-hidden="true" className="py-1 text-xl text-cocoa-400">
                  ↓
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {charts && (
        <div className="grid gap-4 sm:grid-cols-2">
          {charts.map((chart) => (
            <figure
              key={chart.title}
              className="rounded-xl border border-cocoa-500/20 bg-gray-950/40 p-4"
            >
              <figcaption className="mb-4 text-sm font-semibold text-cocoa-300">
                {chart.title}
              </figcaption>
              <div className="space-y-4">
                {chart.bars.map((bar) => (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="text-gray-300">{bar.label}</span>
                      <span className="shrink-0 text-gray-400">
                        {bar.value}/{bar.total}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={`${bar.label}: ${bar.value} out of ${bar.total}`}
                      aria-valuenow={bar.value}
                      aria-valuemin={0}
                      aria-valuemax={bar.total}
                      className="h-2 overflow-hidden rounded-full bg-gray-800"
                    >
                      <div
                        className="h-full rounded-full bg-cocoa-500"
                        style={{ width: `${(bar.value / bar.total) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </figure>
          ))}
        </div>
      )}

      {table && (
        <div className="overflow-x-auto rounded-xl border border-gray-700">
          <table className="w-max min-w-full text-left text-sm">
            <thead className="bg-gray-800/70 text-cocoa-300">
              <tr>
                {table.head.map((heading) => (
                  <th key={heading} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {table.rows.map((row) => (
                <tr key={row.join("|")} className="text-gray-300">
                  {row.map((cell, index) => (
                    index === 0 ? (
                      <th key={index} scope="row" className="whitespace-nowrap px-4 py-3 font-medium text-gray-200">
                        {cell}
                      </th>
                    ) : (
                      <td key={index} className="whitespace-nowrap px-4 py-3">
                        {cell}
                      </td>
                    )
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
