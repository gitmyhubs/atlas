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
import { useToast } from "@/components/ui/toast"

export interface EditRecruiterFormData {
  fullName: string
  email: string
  role: string
  department: string
  jobIds: string[]
  status: string
}

export interface RecruiterData {
  id: string
  fullName: string
  email: string
  role: string
  department: string
  jobIds: string[]
  status: string
}

interface EditRecruiterModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  recruiter?: RecruiterData
  onSave?: (data: EditRecruiterFormData) => void
}

const recruiterRoles = [
  { id: "lead", label: "Lead Recruiter" },
  { id: "senior", label: "Senior Recruiter" },
  { id: "recruiter", label: "Recruiter" },
  { id: "junior", label: "Junior Recruiter" },
]

const departments = [
  { id: "engineering", label: "Engineering" },
  { id: "product", label: "Product" },
  { id: "design", label: "Design" },
  { id: "marketing", label: "Marketing" },
  { id: "sales", label: "Sales" },
  { id: "operations", label: "Operations" },
]

const jobs = [
  { id: "j1", label: "Senior Frontend Developer", detail: "Engineering" },
  { id: "j2", label: "Backend Developer", detail: "Engineering" },
  { id: "j3", label: "Full Stack Developer", detail: "Engineering" },
  { id: "j4", label: "DevOps Engineer", detail: "Engineering" },
  { id: "j5", label: "Data Engineer", detail: "Data & Analytics" },
  { id: "j6", label: "Product Manager", detail: "Product" },
  { id: "j7", label: "UX Designer", detail: "Design" },
  { id: "j8", label: "Marketing Specialist", detail: "Marketing" },
]

const statusOptions = [
  { id: "active", label: "Active" },
  { id: "inactive", label: "Inactive" },
  { id: "pending", label: "Pending" },
]

const placeholderRecruiter: RecruiterData = {
  id: "1",
  fullName: "Jane Smith",
  email: "jane.smith@atlas.com",
  role: "lead",
  department: "engineering",
  jobIds: ["j1", "j3"],
  status: "active",
}

export function EditRecruiterModal({
  open,
  onOpenChange,
  recruiter,
  onSave,
}: EditRecruiterModalProps) {
  const initialData = recruiter ?? placeholderRecruiter

  return (
    <Dialog open={open} onOpenChange={() => onOpenChange(false)}>
      <EditRecruiterForm
        key={initialData.id}
        recruiter={initialData}
        onSave={onSave}
        onClose={() => onOpenChange(false)}
      />
    </Dialog>
  )
}

function EditRecruiterForm({
  recruiter,
  onSave,
  onClose,
}: {
  recruiter: RecruiterData
  onSave?: (data: EditRecruiterFormData) => void
  onClose: () => void
}) {
  const [formData, setFormData] = useState<EditRecruiterFormData>({
    fullName: recruiter.fullName,
    email: recruiter.email,
    role: recruiter.role,
    department: recruiter.department,
    jobIds: recruiter.jobIds,
    status: recruiter.status,
  })
  const { toast } = useToast()

  const updateField = <K extends keyof EditRecruiterFormData>(
    field: K,
    value: EditRecruiterFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCancel = () => {
    onClose()
  }

  const handleSave = () => {
    onSave?.(formData)
    toast("Recruiter updated successfully!", { variant: "success" })
    onClose()
  }

  return (
    <DialogContent className="sm:max-w-lg max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Recruiter</DialogTitle>
          <DialogDescription>
            Update the recruiter&apos;s profile and assignments.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              Personal Information
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="edit-fullName">Full Name</Label>
                <Input
                  id="edit-fullName"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="edit-email">Email Address</Label>
                <Input
                  id="edit-email"
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Role & Department */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              Role & Department
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="edit-role">Recruiter Role</Label>
                <Select
                  id="edit-role"
                  value={formData.role}
                  onChange={(e) => updateField("role", e.target.value)}
                >
                  <option value="" disabled>
                    Select role
                  </option>
                  {recruiterRoles.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="edit-department">Department</Label>
                <Select
                  id="edit-department"
                  value={formData.department}
                  onChange={(e) => updateField("department", e.target.value)}
                >
                  <option value="" disabled>
                    Select department
                  </option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.label}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Assigned Jobs */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              Assigned Jobs
            </h3>
            <p className="text-xs text-muted-foreground">
              Select the jobs this recruiter will be responsible for.
            </p>
            <div className="max-h-48 space-y-1.5 overflow-y-auto rounded-lg border border-border p-2">
              {jobs.map((job) => {
                const isSelected = formData.jobIds.includes(job.id)
                return (
                  <label
                    key={job.id}
                    className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-muted has-checked:bg-primary/5"
                  >
                    <Checkbox
                      checked={isSelected}
                      onChange={() => {
                        setFormData((prev) => ({
                          ...prev,
                          jobIds: prev.jobIds.includes(job.id)
                            ? prev.jobIds.filter((id) => id !== job.id)
                            : [...prev.jobIds, job.id],
                        }))
                      }}
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">
                        {job.label}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {job.detail}
                      </span>
                    </div>
                  </label>
                )
              })}
            </div>
          </div>

          <hr className="border-border" />

          {/* Status */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Status</h3>
            <div className="space-y-1.5">
              <Label htmlFor="edit-status">Account Status</Label>
              <Select
                id="edit-status"
                value={formData.status}
                onChange={(e) => updateField("status", e.target.value)}
              >
                {statusOptions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
  )
}
