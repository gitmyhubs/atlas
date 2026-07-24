import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="bg-canvas-soft py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-hairline bg-neutral-950 p-12 text-center sm:p-16">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-20 left-1/4 h-75 w-75 rounded-full bg-link/20 blur-3xl" />
            <div className="absolute -bottom-20 right-1/4 h-75 w-75 rounded-full bg-violet/20 blur-3xl" />
          </div>

          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Ready to ace your next interview
              <br />
              or hire your next engineer?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Whether you&apos;re preparing for your next developer role or
              building your dream team, Atlas helps you move faster. Start for
              free today.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={ROUTES.register}
                className={
                  buttonVariants({ size: "lg" }) +
                  " group rounded-full bg-white px-8 text-base text-neutral-900 hover:bg-white/90"
                }
              >
                Start Free
                <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={ROUTES.contact}
                className={
                  buttonVariants({ variant: "ghost", size: "lg" }) +
                  " rounded-full px-8 text-base text-white hover:bg-white/10 hover:text-white"
                }
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
