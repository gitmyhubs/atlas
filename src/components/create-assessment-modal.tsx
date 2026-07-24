"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"

export interface AssessmentFormData {
  assessmentName: string
  jobRole: string
  technology: string
  difficulty: string
  duration: string
  passingScore: string
  assessmentType: string
  instructions: string
  status: string
}

const defaultAssessment: AssessmentFormData = {
  assessmentName: "",
  jobRole: "",
  technology: "",
  difficulty: "",
  duration: "",
  passingScore: "",
  assessmentType: "",
  instructions: "",
  status: "Draft",
}

interface CreateAssessmentModalProps {
  mode?: "create" | "edit"
  assessment?: AssessmentFormData | null
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function CreateAssessmentModal({
  mode = "create",
  assessment = null,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
}: CreateAssessmentModalProps) {
  const internalState = React.useState(false)
  const open = controlledOpen ?? internalState[0]
  const setOpen = controlledOnOpenChange ?? internalState[1]

  const isEdit = mode === "edit"
  const initialData = assessment ?? defaultAssessment

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {!isEdit ? (
        <DialogTrigger render={<Button />}>
          <Plus className="h-4 w-4 mr-1.5" />
          Create Assessment
        </DialogTrigger>
      ) : null}
      <DialogContent className="sm:max-w-2xl max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Assessment" : "Create New Assessment"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6" key={assessment ? JSON.stringify(assessment) : undefined}>
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Basic Information</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="assessmentName">Assessment Name</Label>
                <Input id="assessmentName" placeholder="e.g. Frontend Fundamentals" defaultValue={initialData.assessmentName} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="jobRole">Job Role</Label>
                <Select id="jobRole" defaultValue={initialData.jobRole}>
                  <option value="" disabled>Select role</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full Stack Dev">Full Stack Dev</option>
                  <option value="DevOps Engineer">DevOps Engineer</option>
                  <option value="Data Engineer">Data Engineer</option>
                  <option value="Senior Frontend">Senior Frontend</option>
                  <option value="Mobile Developer">Mobile Developer</option>
                  <option value="QA Engineer">QA Engineer</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="technology">Technology</Label>
                <Select id="technology" defaultValue={initialData.technology}>
                  <option value="" disabled>Select technology</option>
                  <option value="React">React</option>
                  <option value="TypeScript">TypeScript</option>
                  <option value="Node.js">Node.js</option>
                  <option value="Python">Python</option>
                  <option value="Java">Java</option>
                  <option value="Go">Go</option>
                  <option value="System Design">System Design</option>
                  <option value="Database">Database</option>
                  <option value="API Design">API Design</option>
                  <option value="CSS">CSS</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="Angular">Angular</option>
                  <option value="Vue.js">Vue.js</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="difficulty">Difficulty</Label>
                <Select id="difficulty" defaultValue={initialData.difficulty}>
                  <option value="" disabled>Select difficulty</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="assessmentType">Assessment Type</Label>
                <Select id="assessmentType" defaultValue={initialData.assessmentType}>
                  <option value="" disabled>Select type</option>
                  <option value="Technical">Technical</option>
                  <option value="Behavioral">Behavioral</option>
                  <option value="Coding">Coding</option>
                  <option value="System Design">System Design</option>
                  <option value="Aptitude">Aptitude</option>
                  <option value="Combined">Combined</option>
                </Select>
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Configuration */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Configuration</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="duration">Duration</Label>
                <Input id="duration" placeholder="e.g. 60 min" defaultValue={initialData.duration} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="passingScore">Passing Score (%)</Label>
                <Input id="passingScore" type="number" min={0} max={100} placeholder="e.g. 70" defaultValue={initialData.passingScore} />
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Instructions */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Instructions</h3>
            <div className="grid gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="instructions">Assessment Instructions</Label>
                <Textarea
                  id="instructions"
                  placeholder="Provide instructions for candidates taking this assessment..."
                  rows={4}
                  defaultValue={initialData.instructions}
                />
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Status */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Status</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="status">Status</Label>
                <Select id="status" defaultValue={initialData.status}>
                  <option value="Draft">Draft</option>
                  <option value="Active">Active</option>
                  <option value="Archived">Archived</option>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="-mx-4 -mb-4 mt-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-between">
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Save Draft
            </Button>
          </div>
          <Button onClick={() => setOpen(false)}>
            {isEdit ? "Save Changes" : "Publish"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
