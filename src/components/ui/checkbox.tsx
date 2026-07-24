import * as React from "react"

import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

function Checkbox({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <div className="relative inline-flex items-center justify-center">
      <input
        type="checkbox"
        data-slot="checkbox"
        className={cn(
          "peer size-4 shrink-0 appearance-none rounded-[4px] border border-input bg-transparent ring-offset-background transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 checked:border-primary checked:bg-primary",
          className
        )}
        suppressHydrationWarning
        {...props}
      />
      <Check className="pointer-events-none absolute hidden h-3 w-3 text-primary-foreground peer-checked:block" />
    </div>
  )
}

export { Checkbox }
