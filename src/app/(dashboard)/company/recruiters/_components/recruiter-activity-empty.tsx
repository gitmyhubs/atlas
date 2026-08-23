import { Activity } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

export function RecruiterActivityEmpty() {
  return (
    <EmptyState
      icon={Activity}
      title="No activity yet"
      description="Recruiter activity will appear here once they start managing candidates, scheduling interviews, and posting jobs."
      className="border-0 bg-transparent"
    />
  );
}
