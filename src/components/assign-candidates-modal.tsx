"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export interface AssignCandidatesFormData {
  jobId: string
  candidateIds: string[]
  dueDate: string
  sendNotification: boolean
}

interface AssignCandidatesModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  assessmentName: string
  onAssign?: (data: AssignCandidatesFormData) => void
}

const defaultData: AssignCandidatesFormData = {
  jobId: "",
  candidateIds: [],
  dueDate: "",
  sendNotification: true,
}

const jobs = [
  { id: "j1", title: "Senior Frontend Developer" },
  { id: "j2", title: "Full Stack Developer" },
  { id: "j3", title: "Backend Developer" },
  { id: "j4", title: "DevOps Engineer" },
  { id: "j5", title: "Data Engineer" },
]

const candidates = [
  { id: "c1", name: "Alice Johnson", email: "alice.johnson@email.com" },
  { id: "c2", name: "Bob Smith", email: "bob.smith@email.com" },
  { id: "c3", name: "Carol Davis", email: "carol.davis@email.com" },
  { id: "c4", name: "David Lee", email: "david.lee@email.com" },
  { id: "c5", name: "Emma Wilson", email: "emma.wilson@email.com" },
  { id: "c6", name: "Frank Brown", email: "frank.brown@email.com" },
  { id: "c7", name: "Grace Taylor", email: "grace.taylor@email.com" },
  { id: "c8", name: "Henry Martinez", email: "henry.martinez@email.com" },
  { id: "c9", name: "Ivy Chen", email: "ivy.chen@email.com" },
  { id: "c10", name: "Jack Anderson", email: "jack.anderson@email.com" },
]

export function AssignCandidatesModal({
  open,
  onOpenChange,
  assessmentName,
  onAssign,
}: AssignCandidatesModalProps) {
  const [formData, setFormData] = useState<AssignCandidatesFormData>(defaultData)

  const handleCancel = () => {
    setFormData(defaultData)
    onOpenChange(false)
  }

  const handleAssign = () => {
    onAssign?.(formData)
    setFormData(defaultData)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleCancel}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Assign Candidates</DialogTitle>
          <DialogDescription>
            Assign candidates to{" "}
            <span className="font-medium text-foreground">{assessmentName}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Select Job */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Job & Candidates</h3>
            <div className="space-y-1.5">
              <Label htmlFor="jobId">Select Job</Label>
              <Select
                id="jobId"
                value={formData.jobId}
                onChange={(e) => setFormData((prev) => ({ ...prev, jobId: e.target.value }))}
              >
                <option value="" disabled>
                  Select a job
                </option>
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <hr className="border-border" />

          {/* Candidate Multi Select */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Select Candidates</h3>
            <div className="max-h-48 space-y-1.5 overflow-y-auto rounded-lg border border-border p-2">
              {candidates.map((candidate) => {
                const isSelected = formData.candidateIds.includes(candidate.id)
                return (
                  <label
                    key={candidate.id}
                    className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-muted has-checked:bg-primary/5"
                  >
                    <Checkbox
                      checked={isSelected}
                      onChange={() => {
                        setFormData((prev) => ({
                          ...prev,
                          candidateIds: prev.candidateIds.includes(candidate.id)
                            ? prev.candidateIds.filter((id) => id !== candidate.id)
                            : [...prev.candidateIds, candidate.id],
                        }))
                      }}
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">{candidate.name}</span>
                      <span className="text-xs text-muted-foreground">{candidate.email}</span>
                    </div>
                  </label>
                )
              })}
            </div>
          </div>

          <hr className="border-border" />

          {/* Due Date & Notification */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Schedule & Notification</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="dueDate">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData((prev) => ({ ...prev, dueDate: e.target.value }))}
                />
              </div>
              <div className="flex items-end pb-1.5">
                <label className="flex cursor-pointer items-center gap-2.5">
                  <Checkbox
                    checked={formData.sendNotification}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        sendNotification: (e.target as HTMLInputElement).checked,
                      }))
                    }
                  />
                  <span className="text-sm font-medium text-foreground">
                    Send Notification
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleAssign}>Assign</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
