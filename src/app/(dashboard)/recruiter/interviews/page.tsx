import type { Metadata } from "next";
import { RecruiterInterviewsPageClient } from "./recruiter-interviews-page-client";

export const metadata: Metadata = {
  title: "Interviews",
  description: "Manage interviews.",
};

export default function RecruiterInterviewsPage() {
  return <RecruiterInterviewsPageClient />;
}
