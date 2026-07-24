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
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"

export interface JobFormData {
  jobTitle: string
  jobRole: string
  department: string
  employmentType: string
  experienceLevel: string
  workplaceType: string
  location: string
  numOpenings: number
  salaryRange: string
  applicationDeadline: string
  requiredSkills: string
  preferredSkills: string
  jobDescription: string
  responsibilities: string
  requirements: string
  allowRemote: boolean
  aiAssessment: boolean
  codingAssessment: boolean
}

const defaultJob: JobFormData = {
  jobTitle: "",
  jobRole: "",
  department: "",
  employmentType: "",
  experienceLevel: "",
  workplaceType: "",
  location: "",
  numOpenings: 1,
  salaryRange: "",
  applicationDeadline: "",
  requiredSkills: "",
  preferredSkills: "",
  jobDescription: "",
  responsibilities: "",
  requirements: "",
  allowRemote: true,
  aiAssessment: false,
  codingAssessment: false,
}

interface PostJobModalProps {
  mode?: "create" | "edit"
  job?: JobFormData | null
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function PostJobModal({
  mode = "create",
  job = null,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
}: PostJobModalProps) {
  const internalState = React.useState(false)
  const open = controlledOpen ?? internalState[0]
  const setOpen = controlledOnOpenChange ?? internalState[1]

  const isEdit = mode === "edit"
  const initialData = job ?? defaultJob

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {!isEdit ? (
        <DialogTrigger render={<Button />}>
          <Plus className="h-4 w-4 mr-1.5" />
          Post New Job
        </DialogTrigger>
      ) : null}
      <DialogContent className="sm:max-w-2xl max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Job" : "Post New Job"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6" key={job ? JSON.stringify(job) : undefined}>
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Basic Information</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="jobTitle">Job Title</Label>
                <Input id="jobTitle" placeholder="e.g. Senior Frontend Engineer" defaultValue={initialData.jobTitle} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="jobRole">Job Role</Label>
                <Input id="jobRole" placeholder="e.g. Engineering" defaultValue={initialData.jobRole} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="department">Department</Label>
                <Select id="department" defaultValue={initialData.department}>
                  <option value="" disabled>Select department</option>
                  <option value="engineering">Engineering</option>
                  <option value="product">Product</option>
                  <option value="design">Design</option>
                  <option value="marketing">Marketing</option>
                  <option value="sales">Sales</option>
                  <option value="hr">Human Resources</option>
                  <option value="finance">Finance</option>
                  <option value="operations">Operations</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="employmentType">Employment Type</Label>
                <Select id="employmentType" defaultValue={initialData.employmentType}>
                  <option value="" disabled>Select type</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Contract</option>
                  <option value="freelance">Freelance</option>
                  <option value="internship">Internship</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="experienceLevel">Experience Level</Label>
                <Select id="experienceLevel" defaultValue={initialData.experienceLevel}>
                  <option value="" disabled>Select level</option>
                  <option value="entry">Entry</option>
                  <option value="mid">Mid</option>
                  <option value="senior">Senior</option>
                  <option value="lead">Lead</option>
                  <option value="executive">Executive</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="workplaceType">Workplace Type</Label>
                <Select id="workplaceType" defaultValue={initialData.workplaceType}>
                  <option value="" disabled>Select workplace</option>
                  <option value="on-site">On-site</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="remote">Remote</option>
                </Select>
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="e.g. San Francisco, CA or Remote" defaultValue={initialData.location} />
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Hiring Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Hiring Details</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="numOpenings">Number of Openings</Label>
                <Input id="numOpenings" type="number" min={1} defaultValue={initialData.numOpenings} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="salaryRange">
                  Salary Range <span className="text-muted-foreground font-normal">(optional)</span>
                </Label>
                <Input id="salaryRange" placeholder="e.g. $100k - $150k" defaultValue={initialData.salaryRange} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="applicationDeadline">Application Deadline</Label>
                <Input id="applicationDeadline" type="date" defaultValue={initialData.applicationDeadline} />
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Skills */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Skills</h3>
            <div className="grid gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="requiredSkills">Required Skills</Label>
                <Textarea
                  id="requiredSkills"
                  placeholder="e.g. React, TypeScript, Node.js (one per line)"
                  rows={3}
                  defaultValue={initialData.requiredSkills}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="preferredSkills">Preferred Skills</Label>
                <Textarea
                  id="preferredSkills"
                  placeholder="e.g. GraphQL, Docker, AWS (one per line)"
                  rows={3}
                  defaultValue={initialData.preferredSkills}
                />
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Description */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Description</h3>
            <div className="grid gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="jobDescription">Job Description</Label>
                <Textarea
                  id="jobDescription"
                  placeholder="Describe the role and responsibilities..."
                  rows={4}
                  defaultValue={initialData.jobDescription}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="responsibilities">Responsibilities</Label>
                <Textarea
                  id="responsibilities"
                  placeholder="List key responsibilities (one per line)"
                  rows={4}
                  defaultValue={initialData.responsibilities}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="requirements">Requirements</Label>
                <Textarea
                  id="requirements"
                  placeholder="List qualifications and requirements (one per line)"
                  rows={4}
                  defaultValue={initialData.requirements}
                />
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Options */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Options</h3>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox defaultChecked={initialData.allowRemote} />
                <span className="text-sm text-foreground">Allow Remote</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox defaultChecked={initialData.aiAssessment} />
                <span className="text-sm text-foreground">AI Assessment Required</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox defaultChecked={initialData.codingAssessment} />
                <span className="text-sm text-foreground">Coding Assessment Required</span>
              </label>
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
            {isEdit ? "Save Changes" : "Publish Job"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
