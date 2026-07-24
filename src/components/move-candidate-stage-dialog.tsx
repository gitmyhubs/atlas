"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export const STAGES = [
  "Applied",
  "Screening",
  "Assessment",
  "Interview",
  "Offer",
  "Hired",
  "Rejected",
] as const

export type Stage = (typeof STAGES)[number]

export const stageVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Applied: "secondary",
  Screening: "outline",
  Assessment: "outline",
  Interview: "default",
  Offer: "secondary",
  Hired: "default",
  Rejected: "destructive",
}

interface MoveCandidateStageDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  candidateName: string
  currentStage: Stage
  onSave: (stage: Stage, notes: string) => void
}

export function MoveCandidateStageDialog({
  open,
  onOpenChange,
  candidateName,
  currentStage,
  onSave,
}: MoveCandidateStageDialogProps) {
  const nextStageOptions = STAGES.filter((s) => s !== currentStage)
  const [nextStage, setNextStage] = useState<Stage>(nextStageOptions[0] ?? STAGES[0])
  const [internalNotes, setInternalNotes] = useState("")

  const handleSave = () => {
    onSave(nextStage, internalNotes)
    setInternalNotes("")
    onOpenChange(false)
  }

  const handleCancel = () => {
    setNextStage(nextStageOptions[0] ?? STAGES[0])
    setInternalNotes("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleCancel}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Move Candidate Stage</DialogTitle>
          <DialogDescription>
            Move <span className="font-medium text-foreground">{candidateName}</span> to a different
            application stage.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Current Stage</Label>
            <div className="flex items-center gap-2">
              <Badge variant={stageVariant[currentStage]}>{currentStage}</Badge>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Next Stage</Label>
            <Select value={nextStage} onChange={(e) => setNextStage(e.target.value as Stage)}>
              {nextStageOptions.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Internal Notes</Label>
            <Textarea
              placeholder="Add any internal notes about this stage change..."
              value={internalNotes}
              onChange={(e) => setInternalNotes(e.target.value)}
              className="min-h-[80px]"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
