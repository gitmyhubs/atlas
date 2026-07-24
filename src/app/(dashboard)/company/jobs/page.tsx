import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { PostJobModal } from "@/components/post-job-modal";
import { JobsTable } from "./jobs-table";

export const metadata: Metadata = {
  title: "Jobs",
  description: "Create and manage your job listings.",
};

export default function CompanyJobsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Jobs"
        description="Create and manage your job listings."
        action={<PostJobModal />}
      />
      <JobsTable />
    </div>
  );
}
