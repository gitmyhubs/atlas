"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { PageHeader } from "@/components/ui/page-header"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ScheduleInterviewModal } from "@/components/schedule-interview-modal"

const interviews = [
  { id: "1", candidate: "Sarah Chen", role: "Senior Frontend", type: "Technical", interviewer: "John Doe", date: "Tomorrow", time: "10:00 AM", status: "Scheduled" },
  { id: "2", candidate: "Marcus Johnson", role: "Product Manager", type: "Culture Fit", interviewer: "Jane Smith", date: "In 2 days", time: "2:00 PM", status: "Scheduled" },
  { id: "3", candidate: "Priya Patel", role: "DevOps Engineer", type: "System Design", interviewer: "John Doe", date: "In 3 days", time: "11:00 AM", status: "Scheduled" },
  { id: "4", candidate: "Alex Kim", role: "Backend Developer", type: "Technical", interviewer: "Jane Smith", date: "Last week", time: "3:00 PM", status: "Completed" },
  { id: "5", candidate: "Emily Rodriguez", role: "UX Designer", type: "Portfolio Review", interviewer: "John Doe", date: "2 weeks ago", time: "9:00 AM", status: "Completed" },
]

const statusColors: Record<string, string> = {
  Scheduled: "bg-primary/10 text-primary",
  Completed: "bg-success/10 text-success",
  Cancelled: "bg-error/10 text-error",
}

export function RecruiterInterviewsPageClient() {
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

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Candidate</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Interviewer</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {interviews.map((interview) => (
              <TableRow key={interview.id}>
                <TableCell>
                  <div>
                    <p className="text-sm font-medium text-foreground">{interview.candidate}</p>
                    <p className="text-xs text-muted-foreground">{interview.role}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{interview.type}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{interview.interviewer}</span>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm text-foreground">{interview.date}</p>
                    <p className="text-xs text-muted-foreground">{interview.time}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[interview.status]}`}>
                    {interview.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ScheduleInterviewModal
        open={scheduleModalOpen}
        onOpenChange={setScheduleModalOpen}
      />
    </div>
  )
}
