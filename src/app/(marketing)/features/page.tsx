import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description: "Discover the features that make Atlas the leading developer assessment platform.",
};

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Features
        </h1>
        <p className="text-lg text-body">
          Everything you need to assess, interview, and hire top developer talent.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { title: "AI Mock Interviews", description: "Practice with AI-powered interview simulations." },
          { title: "Coding Assessments", description: "Evaluate technical skills with real-world challenges." },
          { title: "Live Interviews", description: "Conduct structured interviews with built-in tools." },
          { title: "Resume Analysis", description: "AI-driven resume parsing and candidate matching." },
          { title: "Recruitment Pipeline", description: "Track candidates through every hiring stage." },
          { title: "Analytics Dashboard", description: "Data-driven insights for better hiring decisions." },
        ].map((feature) => (
          <div
            key={feature.title}
            className="rounded-lg border border-hairline bg-canvas p-6"
          >
            <h3 className="mb-2 text-base font-semibold text-ink">{feature.title}</h3>
            <p className="text-sm text-body">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
