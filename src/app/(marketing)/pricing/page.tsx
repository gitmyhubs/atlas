import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for teams of all sizes.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Simple, transparent pricing.
        </h1>
        <p className="text-lg text-body">
          Choose the plan that fits your team. All plans include a 14-day free trial.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {["Starter", "Pro", "Enterprise"].map((plan) => (
          <div
            key={plan}
            className="rounded-lg border border-hairline bg-canvas p-8"
          >
            <h3 className="mb-2 text-lg font-semibold text-ink">{plan}</h3>
            <p className="mb-4 text-sm text-body">Description for {plan} plan.</p>
            <div className="text-3xl font-semibold text-ink">
              {plan === "Enterprise" ? "Custom" : `$${plan === "Starter" ? "49" : "149"}`}
              {plan !== "Enterprise" && (
                <span className="text-sm font-normal text-mute">/month</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
