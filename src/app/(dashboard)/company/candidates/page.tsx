import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { CandidatesTable } from "./candidates-table";

export const metadata: Metadata = {
  title: "Candidates",
  description: "View and manage your candidate pool.",
};

export default function CompanyCandidatesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Candidates"
        description="View and manage your candidate pool."
      />
      <CandidatesTable />
    </div>
  );
}
