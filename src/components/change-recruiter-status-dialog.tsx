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

export interface ChangeStatusFormData {
  status: string
}

export interface ChangeStatusRecruiter {
  id: string
  name: string
  currentStatus: string
}

interface ChangeRecruiterStatusDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  recruiter?: ChangeStatusRecruiter
  onSave?: (data: ChangeStatusFormData) => void
}

const recruiterStatuses = [
  { id: "active", label: "Active" },
  { id: "pending", label: "Pending" },
  { id: "inactive", label: "Inactive" },
]

const statusColors: Record<string, string> = {
  Active: "bg-success/10 text-success",
  Pending: "bg-warning/10 text-warning",
  Inactive: "bg-muted text-muted-foreground",
}

function getStatusId(statusLabel: string): string {
  const match = recruiterStatuses.find((s) => s.label === statusLabel)
  return match?.id ?? ""
}

function getStatusLabel(statusId: string): string {
  const match = recruiterStatuses.find((s) => s.id === statusId)
  return match?.label ?? ""
}

function StatusBadge({ status }: { status: string }) {
  if (!status) return null
  return (
    <Badge
      variant="outline"
      className={cn("border-transparent font-medium", statusColors[status])}
    >
      {status}
    </Badge>
  )
}

const placeholderRecruiter: ChangeStatusRecruiter = {
  id: "1",
  name: "Jane Smith",
  currentStatus: "Active",
}

export function ChangeRecruiterStatusDialog({
  open,
  onOpenChange,
  recruiter,
  onSave,
}: ChangeRecruiterStatusDialogProps) {
  const initialData = recruiter ?? placeholderRecruiter

  return (
    <Dialog open={open} onOpenChange={() => onOpenChange(false)}>
      <ChangeStatusForm
        key={initialData.id}
        recruiter={initialData}
        onSave={onSave}
        onClose={() => onOpenChange(false)}
      />
    </Dialog>
  )
}

function ChangeStatusForm({
  recruiter,
  onSave,
  onClose,
}: {
  recruiter: ChangeStatusRecruiter
  onSave?: (data: ChangeStatusFormData) => void
  onClose: () => void
}) {
  const [selectedStatusId, setSelectedStatusId] = useState(() =>
    getStatusId(recruiter.currentStatus)
  )
  const [showConfirmation, setShowConfirmation] = useState(false)
  const { toast } = useToast()

  const selectedStatusLabel = getStatusLabel(selectedStatusId)
  const hasChanged = selectedStatusLabel !== recruiter.currentStatus

  const handleCancel = () => {
    if (showConfirmation) {
      setShowConfirmation(false)
    } else {
      onClose()
    }
  }

  const handleConfirmClick = () => {
    setShowConfirmation(true)
  }

  const handleSave = () => {
    onSave?.({ status: selectedStatusLabel })
    toast("Recruiter status updated successfully!", { variant: "success" })
    onClose()
  }

  if (showConfirmation) {
    return (
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Confirm Status Change</DialogTitle>
          <DialogDescription>
            Are you sure you want to change{" "}
            <span className="font-medium text-foreground">{recruiter.name}</span>
            &apos;s status?
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-muted/30 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Current
                </p>
                <StatusBadge status={recruiter.currentStatus} />
              </div>
              <span className="text-xs text-muted-foreground">&rarr;</span>
              <div className="space-y-1 text-right">
                <p className="text-xs font-medium text-muted-foreground">
                  New
                </p>
                <StatusBadge status={selectedStatusLabel} />
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    )
  }

  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Change Recruiter Status</DialogTitle>
        <DialogDescription>
          Update the status for{" "}
          <span className="font-medium text-foreground">{recruiter.name}</span>.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-5">
        <div className="space-y-1.5">
          <Label>Current Status</Label>
          <StatusBadge status={recruiter.currentStatus} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="new-status">New Status</Label>
          <Select
            id="new-status"
            value={selectedStatusId}
            onChange={(e) => setSelectedStatusId(e.target.value)}
          >
            <option value="" disabled>
              Select status
            </option>
            {recruiterStatuses.map((status) => (
              <option key={status.id} value={status.id}>
                {status.label}
              </option>
            ))}
          </Select>
        </div>

        {hasChanged && selectedStatusLabel && (
          <div className="space-y-1.5">
            <Label>Preview</Label>
            <div className="flex items-center gap-2">
              <StatusBadge status={recruiter.currentStatus} />
              <span className="text-xs text-muted-foreground">&rarr;</span>
              <StatusBadge status={selectedStatusLabel} />
            </div>
          </div>
        )}
      </div>

      <DialogFooter>
        <Button variant="ghost" onClick={handleCancel}>
          Cancel
        </Button>
        <Button onClick={handleConfirmClick} disabled={!hasChanged}>
          Confirm
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}
