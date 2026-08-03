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
import { cn } from "@/lib/utils"

export interface InviteRecruiterFormData {
  fullName: string
  email: string
  role: string
  department: string
  jobIds: string[]
  sendInvitation: boolean
}

interface InviteRecruiterModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onInvite?: (data: InviteRecruiterFormData) => void
}

const defaultData: InviteRecruiterFormData = {
  fullName: "",
  email: "",
  role: "",
  department: "",
  jobIds: [],
  sendInvitation: true,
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

export function InviteRecruiterModal({
  open,
  onOpenChange,
  onInvite,
}: InviteRecruiterModalProps) {
  const [formData, setFormData] = useState<InviteRecruiterFormData>(defaultData)
  const { toast } = useToast()

  const updateField = <K extends keyof InviteRecruiterFormData>(
    field: K,
    value: InviteRecruiterFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCancel = () => {
    setFormData(defaultData)
    onOpenChange(false)
  }

  const handleInvite = () => {
    onInvite?.(formData)
    toast("Invitation sent successfully!", { variant: "success" })
    setFormData(defaultData)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleCancel}>
      <DialogContent className="sm:max-w-lg max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Invite Recruiter</DialogTitle>
          <DialogDescription>
            Send an invitation to add a new recruiter to your team.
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
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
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
                <Label htmlFor="role">Recruiter Role</Label>
                <Select
                  id="role"
                  value={formData.role}
                  onChange={(e) => updateField("role", e.target.value)}
                >
                  <option value="" disabled>
                    Select role
                  </option>
                  {recruiterRoles.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.label}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="department">Department</Label>
                <Select
                  id="department"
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

          {/* Job Assignments - inline checkbox list pattern from assign-candidates-modal */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              Assign Jobs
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

          {/* Send Invitation - inline ToggleSwitch pattern from candidate/settings */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              Invitation Settings
            </h3>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="sendInvitation" className="cursor-pointer">
                  Send Invitation
                </Label>
                <p className="text-xs text-muted-foreground">
                  Send an email invitation to the recruiter
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateField("sendInvitation", !formData.sendInvitation)
                }
                className={cn(
                  "relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  formData.sendInvitation ? "bg-primary" : "bg-muted"
                )}
                role="switch"
                aria-checked={formData.sendInvitation}
              >
                <span
                  className={cn(
                    "pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform",
                    formData.sendInvitation
                      ? "translate-x-4"
                      : "translate-x-0.5"
                  )}
                />
              </button>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleInvite}>Invite Recruiter</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
