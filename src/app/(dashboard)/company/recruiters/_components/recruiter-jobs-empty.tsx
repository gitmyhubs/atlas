import { Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

interface RecruiterJobsEmptyProps {
  onPostJob?: () => void;
}

export function RecruiterJobsEmpty({ onPostJob }: RecruiterJobsEmptyProps) {
  return (
    <EmptyState
      icon={Briefcase}
      title="No assigned jobs"
      description="This recruiter doesn't have any jobs assigned yet. Assign existing jobs or post a new one to get them started."
      action={
        onPostJob ? (
          <Button variant="outline" size="sm" onClick={onPostJob}>
            <Briefcase className="h-4 w-4 mr-1.5" />
            Post a Job
          </Button>
        ) : undefined
      }
    />
  );
}
