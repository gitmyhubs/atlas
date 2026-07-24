import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-canvas-soft">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-150 w-150 -translate-x-1/2 rounded-full bg-link/5 blur-3xl" />
        <div className="absolute top-20 left-1/4 h-100 w-100 rounded-full bg-violet/5 blur-3xl" />
        <div className="absolute top-40 right-1/4 h-100 w-100 rounded-full bg-cyan-brand/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 pb-24 pt-20 sm:px-6 sm:pb-32 sm:pt-28 lg:px-8 lg:pb-40 lg:pt-36">
        <div className="flex flex-col items-center text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-hairline bg-canvas px-4 py-1.5 text-xs font-mono text-mute">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-link opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-link" />
            </span>
            Now in Public Beta
          </div>

          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Ace your next interview.
            <br />
            <span className="bg-linear-to-r from-link via-violet to-cyan-brand bg-clip-text text-transparent">
              Hire with confidence.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-body sm:text-xl">
            Atlas helps candidates prepare with AI mock interviews and coding
            practice, while giving companies the tools to assess, interview, and
            hire the best developers.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Link
              href={ROUTES.register}
              className={
                buttonVariants({ size: "lg" }) +
                " group rounded-full px-8 text-base"
              }
            >
              Start Free
              <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={ROUTES.features}
              className={
                buttonVariants({ variant: "secondary", size: "lg" }) +
                " rounded-full px-8 text-base"
              }
            >
              Explore Platform
            </Link>
          </div>

          <p className="mt-4 text-xs text-mute">
            No credit card required &middot; Free for candidates
          </p>
        </div>

        <div className="relative mt-16 sm:mt-20 lg:mt-24">
          <div className="rounded-2xl border border-hairline bg-canvas p-2 shadow-2xl shadow-ink/5">
            <div className="rounded-xl bg-canvas-soft-2">
              <div className="flex items-center gap-2 rounded-lg bg-canvas px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-error/60" />
                  <div className="h-3 w-3 rounded-full bg-warning/60" />
                  <div className="h-3 w-3 rounded-full bg-success/60" />
                </div>
                <div className="ml-4 flex-1 rounded-md bg-canvas-soft-2 px-3 py-1 text-xs text-mute">
                  app.atlas.dev
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-4 sm:gap-4 sm:p-4">
                <div className="col-span-2 flex items-center justify-between rounded-lg border border-hairline bg-canvas p-4 sm:col-span-1">
                  <div>
                    <p className="text-xs text-mute">Mock Interview</p>
                    <p className="text-xl font-semibold text-ink sm:text-2xl">
                      87%
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-link/10 text-link">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-between rounded-lg border border-hairline bg-canvas p-4 sm:col-span-1">
                  <div>
                    <p className="text-xs text-mute">Coding Score</p>
                    <p className="text-xl font-semibold text-ink sm:text-2xl">
                      92
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet/10 text-violet">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                      />
                    </svg>
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-between rounded-lg border border-hairline bg-canvas p-4 sm:col-span-1">
                  <div>
                    <p className="text-xs text-mute">Resume Match</p>
                    <p className="text-xl font-semibold text-ink sm:text-2xl">
                      78%
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-brand/10 text-cyan-deep">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-between rounded-lg border border-hairline bg-canvas p-4 sm:col-span-1">
                  <div>
                    <p className="text-xs text-mute">Pipeline</p>
                    <p className="text-xl font-semibold text-ink sm:text-2xl">
                      24
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-highlight-pink/10 text-highlight-pink">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
