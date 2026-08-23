import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

interface RecruitersEmptyProps {
  onInvite?: () => void;
}

export function RecruitersEmpty({ onInvite }: RecruitersEmptyProps) {
  return (
    <EmptyState
      icon={Users}
      title="No recruiters yet"
      description="Get started by inviting your first recruiter to the team. They will be able to manage candidates, schedule interviews, and track hiring progress."
      action={
        onInvite ? (
          <Button size="sm" onClick={onInvite}>
            <Users className="h-4 w-4 mr-1.5" />
            Invite Recruiter
          </Button>
        ) : undefined
      }
    />
  );
}
