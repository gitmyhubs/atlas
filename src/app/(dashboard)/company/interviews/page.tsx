import type { Metadata } from "next";
import { InterviewsPageClient } from "./interviews-page-client";

export const metadata: Metadata = {
  title: "Interviews",
  description: "Manage interviews.",
};

export default function CompanyInterviewsPage() {
  return <InterviewsPageClient />;
}
