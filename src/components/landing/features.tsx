import {
  Brain,
  Code,
  Video,
  FileText,
  BarChart3,
  Users,
  ClipboardCheck,
  Calendar,
  LineChart,
} from "lucide-react";

const candidateFeatures = [
  {
    icon: Brain,
    title: "AI Mock Interviews",
    description:
      "Practice with adaptive AI simulations that provide real-time feedback on technical and behavioral responses.",
    color: "text-link",
    bg: "bg-link/10",
  },
  {
    icon: Code,
    title: "Coding Practice",
    description:
      "Sharpen your skills with challenges across 40+ languages, with AI-powered explanations for every solution.",
    color: "text-violet",
    bg: "bg-violet/10",
  },
  {
    icon: FileText,
    title: "Resume Analyzer",
    description:
      "Get instant feedback on your resume with AI-powered scoring that matches your experience to target roles.",
    color: "text-warning-deep",
    bg: "bg-warning/10",
  },
  {
    icon: Video,
    title: "Live Interviews",
    description:
      "Participate in structured interviews with built-in code editors and collaborative whiteboards.",
    color: "text-cyan-deep",
    bg: "bg-cyan-brand/10",
  },
];

const companyFeatures = [
  {
    icon: ClipboardCheck,
    title: "Candidate Assessment",
    description:
      "Evaluate technical skills with real-world challenges, supported by AI proctoring and plagiarism detection.",
    color: "text-link",
    bg: "bg-link/10",
  },
  {
    icon: Users,
    title: "Recruitment Pipeline",
    description:
      "Track candidates through every hiring stage with customizable workflows and collaborative scorecards.",
    color: "text-highlight-pink",
    bg: "bg-highlight-pink/10",
  },
  {
    icon: Calendar,
    title: "Interview Scheduling",
    description:
      "Automate interview scheduling with calendar integrations, timezone detection, and smart conflict resolution.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: BarChart3,
    title: "Hiring Analytics",
    description:
      "Gain data-driven insights into pipeline health, time-to-hire, candidate quality, and team performance.",
    color: "text-cyan-deep",
    bg: "bg-cyan-brand/10",
  },
  {
    icon: LineChart,
    title: "AI Evaluation",
    description:
      "Leverage AI-powered scoring to objectively evaluate candidates across technical and behavioral dimensions.",
    color: "text-violet",
    bg: "bg-violet/10",
  },
];

export function Features() {
  return (
    <section className="bg-canvas-soft py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-link">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Everything you need to prepare
            <br className="hidden sm:block" />
            and hire with confidence
          </h2>
          <p className="mt-4 text-lg text-body">
            Whether you&apos;re preparing for your next role or building your
            dream team, Atlas has the tools to help you succeed.
          </p>
        </div>

        <div className="mt-12">
          <p className="text-center text-sm font-medium uppercase tracking-wider text-mute">
            For Candidates
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {candidateFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-hairline bg-canvas p-6 transition-all hover:shadow-lg hover:shadow-ink/5 hover:ring-1 hover:ring-hairline-strong"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${feature.bg}`}
                >
                  <feature.icon className={`h-5 w-5 ${feature.color}`} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <p className="text-center text-sm font-medium uppercase tracking-wider text-mute">
            For Companies
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {companyFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-hairline bg-canvas p-6 transition-all hover:shadow-lg hover:shadow-ink/5 hover:ring-1 hover:ring-hairline-strong"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${feature.bg}`}
                >
                  <feature.icon className={`h-5 w-5 ${feature.color}`} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
