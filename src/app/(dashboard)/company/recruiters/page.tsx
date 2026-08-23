"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { RecruiterTable } from "./recruiters-table";
import { InviteRecruiterModal } from "@/components/invite-recruiter-modal";
import { RecruiterActivity } from "@/components/dashboard/widgets/recruiter-activity";
import { RecruiterPerformance } from "@/components/dashboard/widgets/recruiter-performance";
import { EmptyStatesDemo } from "./_components/empty-states-demo";

const recentActivity = [
  {
    id: "1",
    type: "Candidate Assigned" as const,
    recruiter: "Jane Smith",
    initials: "JS",
    timestamp: "10 minutes ago",
    relatedJob: "Senior Frontend Developer",
  },
  {
    id: "2",
    type: "Interview Scheduled" as const,
    recruiter: "Sarah Lee",
    initials: "SL",
    timestamp: "1 hour ago",
    relatedJob: "Product Manager",
  },
  {
    id: "3",
    type: "Job Posted" as const,
    recruiter: "Rachel Green",
    initials: "RG",
    timestamp: "3 hours ago",
    relatedJob: "DevOps Engineer",
  },
  {
    id: "4",
    type: "Assessment Reviewed" as const,
    recruiter: "Mike Wilson",
    initials: "MW",
    timestamp: "5 hours ago",
    relatedJob: "Backend Developer",
  },
  {
    id: "5",
    type: "Candidate Hired" as const,
    recruiter: "Lisa Park",
    initials: "LP",
    timestamp: "1 day ago",
    relatedJob: "UX Designer",
  },
];

export default function CompanyRecruitersPage() {
  const [inviteOpen, setInviteOpen] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recruiters"
        description="Manage recruiter accounts and their job assignments."
        action={
          <Button onClick={() => setInviteOpen(true)}>
            <Plus className="h-4 w-4 mr-1.5" />
            Invite Recruiter
          </Button>
        }
      />
      <RecruiterPerformance />
      <RecruiterTable />
      <RecruiterActivity
        title="Recent Activity"
        items={recentActivity}
      />
      <InviteRecruiterModal open={inviteOpen} onOpenChange={setInviteOpen} />
      <EmptyStatesDemo onInvite={() => setInviteOpen(true)} />
    </div>
  );
}
