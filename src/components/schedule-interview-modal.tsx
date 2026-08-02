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
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export interface ScheduleInterviewFormData {
  candidate: string
  job: string
  interviewType: string
  interviewer: string
  date: string
  time: string
  duration: string
  notes: string
}

interface ScheduleInterviewModalProps {
  mode?: "create" | "edit"
  interviewData?: ScheduleInterviewFormData | null
  open: boolean
  onOpenChange: (open: boolean) => void
  candidateName?: string
  onSchedule?: (data: ScheduleInterviewFormData) => void
}

const defaultData: ScheduleInterviewFormData = {
  candidate: "",
  job: "",
  interviewType: "",
  interviewer: "",
  date: "",
  time: "",
  duration: "",
  notes: "",
}

export function ScheduleInterviewModal({
  mode = "create",
  interviewData = null,
  open,
  onOpenChange,
  candidateName,
  onSchedule,
}: ScheduleInterviewModalProps) {
  const isEdit = mode === "edit"
  const initialData = interviewData ?? { ...defaultData, candidate: candidateName ?? "" }

  const [formData, setFormData] = useState<ScheduleInterviewFormData>(() => ({ ...initialData }))

  const updateField = <K extends keyof ScheduleInterviewFormData>(
    field: K,
    value: ScheduleInterviewFormData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCancel = () => {
    setFormData({ ...initialData })
    onOpenChange(false)
  }

  const handleSchedule = () => {
    onSchedule?.(formData)
    setFormData({ ...initialData })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleCancel}>
      <DialogContent className="sm:max-w-lg max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Interview" : "Schedule Interview"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update the interview details below."
              : "Fill in the details to schedule an interview."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6" key={interviewData ? JSON.stringify(interviewData) : undefined}>
          {/* Candidate & Job */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Candidate & Job</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="candidate">Candidate</Label>
                <Select
                  id="candidate"
                  value={formData.candidate}
                  onChange={(e) => updateField("candidate", e.target.value)}
                >
                  <option value="" disabled>
                    Select candidate
                  </option>
                  <option value="Sarah Chen">Sarah Chen</option>
                  <option value="Marcus Johnson">Marcus Johnson</option>
                  <option value="Priya Patel">Priya Patel</option>
                  <option value="Alex Kim">Alex Kim</option>
                  <option value="Emily Rodriguez">Emily Rodriguez</option>
                  <option value="David Park">David Park</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="job">Job</Label>
                <Select
                  id="job"
                  value={formData.job}
                  onChange={(e) => updateField("job", e.target.value)}
                >
                  <option value="" disabled>
                    Select job
                  </option>
                  <option value="Senior Frontend Engineer">Senior Frontend Engineer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Product Manager">Product Manager</option>
                  <option value="DevOps Engineer">DevOps Engineer</option>
                  <option value="UX Designer">UX Designer</option>
                  <option value="Data Scientist">Data Scientist</option>
                </Select>
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Interview Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Interview Details</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="interviewType">Interview Type</Label>
                <Select
                  id="interviewType"
                  value={formData.interviewType}
                  onChange={(e) => updateField("interviewType", e.target.value)}
                >
                  <option value="" disabled>
                    Select type
                  </option>
                  <option value="Technical">Technical</option>
                  <option value="Behavioral">Behavioral</option>
                  <option value="HR Screen">HR Screen</option>
                  <option value="System Design">System Design</option>
                  <option value="Culture Fit">Culture Fit</option>
                  <option value="Final">Final</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="interviewer">Interviewer</Label>
                <Select
                  id="interviewer"
                  value={formData.interviewer}
                  onChange={(e) => updateField("interviewer", e.target.value)}
                >
                  <option value="" disabled>
                    Select interviewer
                  </option>
                  <option value="John Doe">John Doe</option>
                  <option value="Jane Smith">Jane Smith</option>
                  <option value="Mike Williams">Mike Williams</option>
                  <option value="Sarah Lee">Sarah Lee</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="date">Interview Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => updateField("date", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="time">Interview Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => updateField("time", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="duration">Duration</Label>
                <Select
                  id="duration"
                  value={formData.duration}
                  onChange={(e) => updateField("duration", e.target.value)}
                >
                  <option value="" disabled>
                    Select duration
                  </option>
                  <option value="15 min">15 min</option>
                  <option value="30 min">30 min</option>
                  <option value="45 min">45 min</option>
                  <option value="60 min">60 min</option>
                  <option value="90 min">90 min</option>
                </Select>
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Notes */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Notes</h3>
            <div className="grid gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="notes">
                  Notes{" "}
                  <span className="text-muted-foreground font-normal">(optional)</span>
                </Label>
                <Textarea
                  id="notes"
                  placeholder="Add any notes or instructions for the interview..."
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSchedule}>{isEdit ? "Save Changes" : "Schedule Interview"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
