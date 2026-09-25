import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"

interface SettingsRowProps extends Omit<ComponentProps<"div">, "children"> {
  label: string
  description?: string
  children: ReactNode
}

export function SettingsRow({
  label,
  description,
  children,
  className,
  ...props
}: SettingsRowProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4",
        className
      )}
      {...props}
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center justify-end">
        {children}
      </div>
    </div>
  )
}
