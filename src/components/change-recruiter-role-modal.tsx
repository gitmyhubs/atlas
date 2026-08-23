"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { useToast } from "@/components/ui/toast"
import { cn } from "@/lib/utils"

export interface ChangeRoleFormData {
  role: string
}

export interface ChangeRoleRecruiter {
  id: string
  name: string
  currentRole: string
}

interface ChangeRecruiterRoleModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  recruiter?: ChangeRoleRecruiter
  onSave?: (data: ChangeRoleFormData) => void
}

const recruiterRoles = [
  { id: "lead", label: "Lead Recruiter" },
  { id: "senior", label: "Senior Recruiter" },
  { id: "recruiter", label: "Recruiter" },
  { id: "junior", label: "Junior Recruiter" },
]

const roleColors: Record<string, string> = {
  "Lead Recruiter": "bg-primary/10 text-primary",
  "Senior Recruiter": "bg-violet-soft text-violet-deep",
  Recruiter: "bg-success/10 text-success",
  "Junior Recruiter": "bg-cyan-soft text-cyan-deep",
}

function getRoleId(roleLabel: string): string {
  const match = recruiterRoles.find((r) => r.label === roleLabel)
  return match?.id ?? ""
}

function getRoleLabel(roleId: string): string {
  const match = recruiterRoles.find((r) => r.id === roleId)
  return match?.label ?? ""
}

function RoleBadge({ role }: { role: string }) {
  if (!role) return null
  return (
    <Badge
      variant="outline"
      className={cn("border-transparent font-medium", roleColors[role])}
    >
      {role}
    </Badge>
  )
}

const placeholderRecruiter: ChangeRoleRecruiter = {
  id: "1",
  name: "Jane Smith",
  currentRole: "Lead Recruiter",
}

export function ChangeRecruiterRoleModal({
  open,
  onOpenChange,
  recruiter,
  onSave,
}: ChangeRecruiterRoleModalProps) {
  const initialData = recruiter ?? placeholderRecruiter

  return (
    <Dialog open={open} onOpenChange={() => onOpenChange(false)}>
      <ChangeRoleForm
        key={initialData.id}
        recruiter={initialData}
        onSave={onSave}
        onClose={() => onOpenChange(false)}
      />
    </Dialog>
  )
}

function ChangeRoleForm({
  recruiter,
  onSave,
  onClose,
}: {
  recruiter: ChangeRoleRecruiter
  onSave?: (data: ChangeRoleFormData) => void
  onClose: () => void
}) {
  const [selectedRoleId, setSelectedRoleId] = useState(() =>
    getRoleId(recruiter.currentRole)
  )
  const { toast } = useToast()

  const selectedRoleLabel = getRoleLabel(selectedRoleId)
  const hasChanged = selectedRoleLabel !== recruiter.currentRole

  const handleCancel = () => {
    onClose()
  }

  const handleSave = () => {
    if (!selectedRoleLabel) return
    onSave?.({ role: selectedRoleLabel })
    toast("Recruiter role updated successfully!", { variant: "success" })
    onClose()
  }

  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Change Recruiter Role</DialogTitle>
        <DialogDescription>
          Update the role for <span className="font-medium text-foreground">{recruiter.name}</span>.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="current-role">Current Role</Label>
          <RoleBadge role={recruiter.currentRole} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="new-role">New Role</Label>
          <Select
            id="new-role"
            value={selectedRoleId}
            onChange={(e) => setSelectedRoleId(e.target.value)}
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

        {hasChanged && selectedRoleLabel && (
          <div className="space-y-1.5">
            <Label>Preview</Label>
            <div className="flex items-center gap-2">
              <RoleBadge role={recruiter.currentRole} />
              <span className="text-xs text-muted-foreground">&rarr;</span>
              <RoleBadge role={selectedRoleLabel} />
            </div>
          </div>
        )}
      </div>

      <DialogFooter>
        <Button variant="ghost" onClick={handleCancel}>
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={!hasChanged}>
          Save
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}
