import {
  UserPlus,
  ClipboardCheck,
  TrendingUp,
  Code,
  Brain,
  Video,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Brain,
    title: "Candidate Prepares",
    description:
      "Candidates use AI mock interviews, coding practice, and resume tools to prepare for their next role.",
    color: "text-link",
    bg: "bg-link/10",
  },
  {
    number: "02",
    icon: Code,
    title: "Complete Assessments",
    description:
      "Candidates complete coding challenges and technical assessments designed to match job requirements.",
    color: "text-violet",
    bg: "bg-violet/10",
  },
  {
    number: "03",
    icon: Video,
    title: "AI & Live Interviews",
    description:
      "Candidates go through AI-scored mock interviews followed by live structured interviews with your team.",
    color: "text-cyan-deep",
    bg: "bg-cyan-brand/10",
  },
  {
    number: "04",
    icon: ClipboardCheck,
    title: "Company Evaluates",
    description:
      "Hiring teams review AI-powered scores, assessment results, and interview feedback in one dashboard.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    number: "05",
    icon: UserPlus,
    title: "Hire with Confidence",
    description:
      "Make data-driven hiring decisions backed by comprehensive candidate analytics and team collaboration.",
    color: "text-highlight-pink",
    bg: "bg-highlight-pink/10",
  },
  {
    number: "06",
    icon: TrendingUp,
    title: "Track & Improve",
    description:
      "Monitor hiring metrics, candidate success rates, and continuously refine your evaluation process.",
    color: "text-warning-deep",
    bg: "bg-warning/10",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            From preparation to hiring
            <br className="hidden sm:block" />
            in six steps
          </h2>
          <p className="mt-4 text-lg text-body">
            A complete journey that helps candidates prepare and companies hire
            with confidence.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="relative text-center">
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
                  <div
                    className={`absolute inset-0 rounded-2xl ${step.bg} blur-xl opacity-60`}
                  />
                  <div
                    className={`relative flex h-16 w-16 items-center justify-center rounded-2xl border border-hairline bg-canvas`}
                  >
                    <step.icon className={`h-7 w-7 ${step.color}`} />
                  </div>
                </div>
                <div className="mt-6 font-mono text-xs font-medium text-mute">
                  STEP {step.number}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
