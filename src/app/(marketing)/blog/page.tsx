import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights and updates from the Atlas team.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Blog
      </h1>
      <div className="grid gap-6 md:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="rounded-lg border border-hairline bg-canvas p-6"
          >
            <div className="mb-2 text-xs font-mono text-mute">Jan {i}, 2025</div>
            <h2 className="mb-2 text-lg font-semibold text-ink">
              Blog Post Title {i}
            </h2>
            <p className="text-sm text-body">
              A brief description of this blog post content.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
