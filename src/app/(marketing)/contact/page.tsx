import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Atlas team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="mb-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Contact Us
      </h1>
      <p className="mb-8 text-lg text-body">
        Have a question? We&apos;d love to hear from you.
      </p>
      <div className="rounded-lg border border-hairline bg-canvas p-8">
        <p className="text-sm text-mute">Contact form coming soon.</p>
      </div>
    </div>
  );
}
