import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { CreateAssessmentModal } from "@/components/create-assessment-modal";
import { AssessmentsTable } from "./assessments-table";

export const metadata: Metadata = {
  title: "Assessments",
  description: "Manage coding assessments.",
};

export default function CompanyAssessmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Assessments"
        description="Create and manage coding assessments for candidates."
        action={<CreateAssessmentModal />}
      />
      <AssessmentsTable />
    </div>
  );
}
