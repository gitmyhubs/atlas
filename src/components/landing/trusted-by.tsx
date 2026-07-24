export function TrustedBy() {
  return (
    <section className="border-y border-hairline bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-wider text-mute">
          Built for modern engineering teams
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-mute sm:gap-x-12">
          {[
            "Startups",
            "Scaleups",
            "Enterprises",
            "Agencies",
            "Universities",
          ].map((segment) => (
            <div
              key={segment}
              className="flex items-center gap-2 transition-colors hover:text-ink"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-canvas-soft-2">
                <span className="text-xs font-bold text-mute">
                  {segment.charAt(0)}
                </span>
              </div>
              <span className="text-sm font-semibold tracking-tight">
                {segment}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-body">
          Trusted by startups, scaleups, and enterprises worldwide
        </p>
      </div>
    </section>
  );
}
