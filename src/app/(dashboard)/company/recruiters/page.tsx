import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { RecruiterTable } from "./recruiters-table";

export const metadata: Metadata = {
  title: "Recruiters",
  description: "Manage recruiter accounts and their job assignments.",
};

export default function CompanyRecruitersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Recruiters"
        description="Manage recruiter accounts and their job assignments."
        action={
          <Button>
            <Plus className="h-4 w-4 mr-1.5" />
            Invite Recruiter
          </Button>
        }
      />
      <RecruiterTable />
    </div>
  );
}
