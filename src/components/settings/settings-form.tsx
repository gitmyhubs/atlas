"use client"

import { useRef } from "react"
import type { FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/toast"
import { cn } from "@/lib/utils"

interface SettingsFormProps
  extends Omit<React.ComponentProps<"form">, "onSubmit"> {
  onSave?: () => void
  onCancel?: () => void
  saveLabel?: string
  cancelLabel?: string
  feedbackMessage?: string
}

export function SettingsForm({
  children,
  className,
  onSave,
  onCancel,
  saveLabel = "Save changes",
  cancelLabel = "Cancel",
  feedbackMessage = "Changes saved locally.",
  ...props
}: SettingsFormProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const { toast } = useToast()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSave?.()
    toast(feedbackMessage, { variant: "success" })
  }

  const handleCancel = () => {
    onCancel?.()
    formRef.current?.reset()
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={cn("space-y-4", className)}
      {...props}
    >
      {children}
      <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={handleCancel}
          className="min-h-11 w-full sm:w-auto"
        >
          {cancelLabel}
        </Button>
        <Button type="submit" className="min-h-11 w-full sm:w-auto">
          {saveLabel}
        </Button>
      </div>
    </form>
  )
}
