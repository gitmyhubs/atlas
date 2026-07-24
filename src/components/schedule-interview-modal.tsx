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
  interviewType: string
  date: string
  time: string
  duration: string
  interviewer: string
  meetingLink: string
  notes: string
}

interface ScheduleInterviewModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  candidateName: string
  onSchedule?: (data: ScheduleInterviewFormData) => void
}

const defaultData: ScheduleInterviewFormData = {
  interviewType: "",
  date: "",
  time: "",
  duration: "",
  interviewer: "",
  meetingLink: "",
  notes: "",
}

export function ScheduleInterviewModal({
  open,
  onOpenChange,
  candidateName,
  onSchedule,
}: ScheduleInterviewModalProps) {
  const [formData, setFormData] = useState<ScheduleInterviewFormData>(defaultData)

  const updateField = <K extends keyof ScheduleInterviewFormData>(
    field: K,
    value: ScheduleInterviewFormData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCancel = () => {
    setFormData(defaultData)
    onOpenChange(false)
  }

  const handleSchedule = () => {
    onSchedule?.(formData)
    setFormData(defaultData)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleCancel}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Schedule Interview</DialogTitle>
          <DialogDescription>
            Schedule an interview with{" "}
            <span className="font-medium text-foreground">{candidateName}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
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
              <div className="space-y-1.5">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => updateField("date", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => updateField("time", e.target.value)}
                />
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Interviewer & Meeting */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Interviewer & Meeting</h3>
            <div className="grid gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="interviewer">Interviewer</Label>
                <Input
                  id="interviewer"
                  placeholder="e.g. John Doe"
                  value={formData.interviewer}
                  onChange={(e) => updateField("interviewer", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="meetingLink">
                  Meeting Link{" "}
                  <span className="text-muted-foreground font-normal">(optional)</span>
                </Label>
                <Input
                  id="meetingLink"
                  type="url"
                  placeholder="e.g. https://meet.google.com/abc-defg-hij"
                  value={formData.meetingLink}
                  onChange={(e) => updateField("meetingLink", e.target.value)}
                />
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
          <Button onClick={handleSchedule}>Schedule Interview</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
