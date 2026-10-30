"use client";

import { AUTH_ROLE_OPTIONS, type AuthRole } from "@/lib/auth-role";
import { cn } from "@/lib/utils";

interface AuthRoleTabsProps {
  value: AuthRole;
  onValueChange: (role: AuthRole) => void;
  className?: string;
}

export function AuthRoleTabs({
  value,
  onValueChange,
  className,
}: AuthRoleTabsProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Choose account type"
      className={cn(
        "grid grid-cols-2 gap-1 rounded-lg border border-border bg-muted/50 p-1",
        className
      )}
    >
      {AUTH_ROLE_OPTIONS.map((option) => {
        const Icon = option.icon;
        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onValueChange(option.value)}
            className={cn(
              "inline-flex h-11 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium transition-[color,background-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:h-10",
              isActive
                ? "bg-card text-foreground shadow-sm ring-1 ring-foreground/10"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon aria-hidden="true" className="size-4" />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
