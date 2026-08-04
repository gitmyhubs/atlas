"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { SearchInput } from "@/components/ui/search-input"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Search } from "lucide-react"

export interface AssignJobsFormData {
  jobIds: string[]
}

export interface AssignJobsRecruiter {
  id: string
  name: string
  jobIds: string[]
}

interface AssignJobsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  recruiter?: AssignJobsRecruiter
  onSave?: (data: AssignJobsFormData) => void
}

const availableJobs = [
  { id: "j1", title: "Senior Frontend Developer", department: "Engineering", type: "Full-time" },
  { id: "j2", title: "Backend Developer", department: "Engineering", type: "Full-time" },
  { id: "j3", title: "Full Stack Developer", department: "Engineering", type: "Full-time" },
  { id: "j4", title: "DevOps Engineer", department: "Engineering", type: "Contract" },
  { id: "j5", title: "Data Engineer", department: "Data & Analytics", type: "Full-time" },
  { id: "j6", title: "Product Manager", department: "Product", type: "Full-time" },
  { id: "j7", title: "UX Designer", department: "Design", type: "Full-time" },
  { id: "j8", title: "Marketing Specialist", department: "Marketing", type: "Part-time" },
  { id: "j9", title: "QA Engineer", department: "Engineering", type: "Full-time" },
  { id: "j10", title: "Technical Writer", department: "Engineering", type: "Contract" },
]

const placeholderRecruiter: AssignJobsRecruiter = {
  id: "1",
  name: "Jane Smith",
  jobIds: ["j1", "j3"],
}

export function AssignJobsModal({
  open,
  onOpenChange,
  recruiter,
  onSave,
}: AssignJobsModalProps) {
  const initialData = recruiter ?? placeholderRecruiter

  return (
    <Dialog open={open} onOpenChange={() => onOpenChange(false)}>
      <AssignJobsForm
        key={initialData.id}
        recruiter={initialData}
        onSave={onSave}
        onClose={() => onOpenChange(false)}
      />
    </Dialog>
  )
}

function AssignJobsForm({
  recruiter,
  onSave,
  onClose,
}: {
  recruiter: AssignJobsRecruiter
  onSave?: (data: AssignJobsFormData) => void
  onClose: () => void
}) {
  const [selectedJobIds, setSelectedJobIds] = useState<string[]>(recruiter.jobIds)
  const [search, setSearch] = useState("")

  const filteredJobs = useMemo(() => {
    if (!search) return availableJobs
    const query = search.toLowerCase()
    return availableJobs.filter(
      (job) =>
        job.title.toLowerCase().includes(query) ||
        job.department.toLowerCase().includes(query)
    )
  }, [search])

  const toggleJob = (jobId: string) => {
    setSelectedJobIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    )
  }

  const handleCancel = () => {
    setSelectedJobIds(recruiter.jobIds)
    setSearch("")
    onClose()
  }

  const handleSave = () => {
    onSave?.({ jobIds: selectedJobIds })
    setSearch("")
    onClose()
  }

  const assignedCount = selectedJobIds.length

  return (
    <DialogContent className="sm:max-w-lg max-h-[90dvh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Assign Jobs</DialogTitle>
        <DialogDescription>
          Manage job assignments for{" "}
          <span className="font-medium text-foreground">{recruiter.name}</span>.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-6">
        {/* Assigned Jobs Summary */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">
              Assigned Jobs
            </h3>
            <Badge variant="secondary" className="text-xs">
              {assignedCount} selected
            </Badge>
          </div>
          {assignedCount === 0 ? (
            <p className="text-xs text-muted-foreground">
              No jobs assigned yet. Select jobs from the list below.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {availableJobs
                .filter((job) => selectedJobIds.includes(job.id))
                .map((job) => (
                  <Badge key={job.id} variant="outline" className="gap-1 text-xs">
                    <Briefcase className="h-3 w-3" />
                    {job.title}
                  </Badge>
                ))}
            </div>
          )}
        </div>

        <hr className="border-border" />

        {/* Available Jobs */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">
            Available Jobs
          </h3>
          <div className="relative">
            <SearchInput
              placeholder="Search jobs..."
              value={search}
              onChange={setSearch}
              className="w-full"
            />
          </div>
          <div className="max-h-56 space-y-1 overflow-y-auto rounded-lg border border-border p-2">
            {filteredJobs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <Search className="mb-2 h-5 w-5 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  No jobs found matching &ldquo;{search}&rdquo;
                </p>
              </div>
            ) : (
              filteredJobs.map((job) => {
                const isSelected = selectedJobIds.includes(job.id)
                return (
                  <label
                    key={job.id}
                    className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-2 transition-colors hover:bg-muted has-checked:bg-primary/5"
                  >
                    <Checkbox
                      checked={isSelected}
                      onChange={() => toggleJob(job.id)}
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium text-foreground truncate">
                        {job.title}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {job.department} &middot; {job.type}
                      </span>
                    </div>
                  </label>
                )
              })
            )}
          </div>
        </div>
      </div>

      <DialogFooter>
        <Button variant="ghost" onClick={handleCancel}>
          Cancel
        </Button>
        <Button onClick={handleSave}>Save</Button>
      </DialogFooter>
    </DialogContent>
  )
}
