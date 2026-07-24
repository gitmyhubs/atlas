const metrics = [
  {
    value: "12K+",
    label: "Coding Assessments Completed",
    description: "Technical challenges solved across 40+ programming languages",
  },
  {
    value: "8.5K+",
    label: "AI Interviews Conducted",
    description: "Mock interviews completed with real-time AI feedback",
  },
  {
    value: "94%",
    label: "Interview Completion Rate",
    description: "Candidates who complete the full assessment process",
  },
  {
    value: "42%",
    label: "Faster Time to Hire",
    description: "Reduction in average time-to-offer for engineering roles",
  },
  {
    value: "89%",
    label: "Candidate Success Rate",
    description: "Candidates who receive at least one interview invitation",
  },
  {
    value: "350+",
    label: "Companies Using Atlas",
    description: "Engineering teams trust Atlas for their hiring process",
  },
];

export function Metrics() {
  return (
    <section className="bg-canvas-soft-2 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-deep">
            By the Numbers
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Results that speak
            <br className="hidden sm:block" />
            for themselves
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-hairline bg-canvas p-6 text-center"
            >
              <div className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-2 text-sm font-medium text-ink">
                {metric.label}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-body">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
