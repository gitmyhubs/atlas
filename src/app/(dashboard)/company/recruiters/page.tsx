"use client"

import { useState } from "react"
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { RecruiterTable } from "./recruiters-table";
import { InviteRecruiterModal } from "@/components/invite-recruiter-modal";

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
      <RecruiterTable />
      <InviteRecruiterModal open={inviteOpen} onOpenChange={setInviteOpen} />
    </div>
  );
}
