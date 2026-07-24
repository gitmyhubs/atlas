import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Atlas and our mission to transform developer hiring.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="mb-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        About Atlas
      </h1>
      <p className="mb-6 text-lg text-body">
        Atlas is an AI-powered Developer Assessment and Recruitment Platform designed
        for companies, HR teams, recruiters, and candidates.
      </p>
      <p className="text-body">
        Our mission is to make developer hiring fair, efficient, and data-driven.
      </p>
    </div>
  );
}
