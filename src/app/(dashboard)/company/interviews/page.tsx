import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { InterviewsTable } from "./interviews-table";

export const metadata: Metadata = {
  title: "Interviews",
  description: "Manage interviews.",
};

export default function CompanyInterviewsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Interviews"
        description="Schedule and manage candidate interviews."
        action={
          <Button>
            <Plus className="h-4 w-4 mr-1.5" />
            Schedule Interview
          </Button>
        }
      />
      <InterviewsTable />
    </div>
  );
}
