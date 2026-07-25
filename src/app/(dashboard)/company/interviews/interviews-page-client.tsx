"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import { InterviewsTable } from "./interviews-table"
import { ScheduleInterviewModal } from "@/components/schedule-interview-modal"

export function InterviewsPageClient() {
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Interviews"
        description="Schedule and manage candidate interviews."
        action={
          <Button onClick={() => setScheduleModalOpen(true)}>
            <Plus className="h-4 w-4 mr-1.5" />
            Schedule Interview
          </Button>
        }
      />
      <InterviewsTable />
      <ScheduleInterviewModal
        open={scheduleModalOpen}
        onOpenChange={setScheduleModalOpen}
      />
    </div>
  )
}
