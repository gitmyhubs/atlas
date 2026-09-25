"use client"

import { useEffect, useId, useRef, useState } from "react"
import type { ComponentType } from "react"
import { AlertTriangle } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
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
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/toast"
import { cn } from "@/lib/utils"

interface SettingsDangerZoneProps {
  title: string
  description: string
  warningTitle: string
  warningDescription: string
  actionLabel: string
  confirmationText: string
  onConfirm?: () => void
  toastMessage?: string
  icon?: ComponentType<{ className?: string }>
  className?: string
}

export function SettingsDangerZone({
  title,
  description,
  warningTitle,
  warningDescription,
  actionLabel,
  confirmationText,
  onConfirm,
  toastMessage = "Action completed locally.",
  icon: Icon = AlertTriangle,
  className,
}: SettingsDangerZoneProps) {
  const { toast } = useToast()
  const inputId = useId()
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [open, setOpen] = useState(false)
  const [confirmation, setConfirmation] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const handleOpenChange = (nextOpen: boolean) => {
    if (loading) return
    setOpen(nextOpen)
    if (!nextOpen) setConfirmation("")
  }

  const handleConfirm = () => {
    if (confirmation !== confirmationText) return

    setLoading(true)
    timeoutRef.current = setTimeout(() => {
      setLoading(false)
      setOpen(false)
      setConfirmation("")
      onConfirm?.()
      toast(toastMessage, { variant: "success" })
      timeoutRef.current = null
    }, 500)
  }

  return (
    <>
      <Card className={cn("border-destructive/30", className)}>
        <CardHeader>
          <CardTitle className="text-destructive">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
            <div className="flex gap-3">
              <Icon className="size-5 shrink-0 text-destructive" />
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-medium text-foreground">
                  {warningTitle}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {warningDescription}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="destructive"
              onClick={() => setOpen(true)}
              className="min-h-11 w-full sm:w-auto"
            >
              <Icon className="mr-1.5 size-3.5" />
              {actionLabel}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
              This action cannot be undone. The requested change will only be
              simulated in this preview.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor={inputId} className="text-sm text-muted-foreground">
              Type{" "}
              <span className="font-mono font-medium text-foreground">
                {confirmationText}
              </span>{" "}
              to confirm
            </Label>
            <Input
              id={inputId}
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              placeholder={`Type "${confirmationText}" to confirm`}
              autoComplete="off"
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={loading}
              className="min-h-11"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirm}
              disabled={confirmation !== confirmationText || loading}
              className="min-h-11"
            >
              {loading ? "Processing..." : actionLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
