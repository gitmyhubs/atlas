"use client";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ComponentType<{ className?: string }>;
  description?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  change,
  changeLabel = "vs last period",
  icon: Icon,
  description,
  className,
}: StatCardProps) {
  const trend =
    change && change > 0 ? "up" : change && change < 0 ? "down" : "neutral";

  return (
    <Card className={cn("p-2.5 sm:p-3 lg:p-4", className)}>
      <div className="flex items-start justify-between gap-2 sm:gap-3">
        <div className="min-w-0 space-y-0.5 sm:space-y-1">
          <p className="text-[0.65rem] font-medium text-muted-foreground sm:text-xs">{title}</p>
          <p className="text-lg font-semibold tracking-tight text-foreground sm:text-xl lg:text-2xl">
            {value}
          </p>
        </div>
        {Icon && (
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted sm:h-8 sm:w-8 lg:h-9 lg:w-9">
            <Icon className="h-3.5 w-3.5 text-muted-foreground sm:h-4 sm:w-4" />
          </div>
        )}
      </div>
      {(change !== undefined || description) && (
        <div className="mt-1.5 flex flex-wrap items-center gap-1 sm:mt-2 sm:gap-2">
          {change !== undefined && (
            <span
              className={cn(
                "inline-flex items-center gap-1 text-[0.65rem] font-medium sm:text-xs",
                trend === "up" && "text-success",
                trend === "down" && "text-error",
                trend === "neutral" && "text-muted-foreground"
              )}
            >
              {trend === "up" && <TrendingUp className="h-3 w-3" />}
              {trend === "down" && <TrendingDown className="h-3 w-3" />}
              {trend === "neutral" && <Minus className="h-3 w-3" />}
              {Math.abs(change)}%
            </span>
          )}
          {description && (
            <span className="text-[0.65rem] text-muted-foreground sm:text-xs">{description}</span>
          )}
          {change !== undefined && !description && (
            <span className="text-[0.65rem] text-muted-foreground sm:text-xs">{changeLabel}</span>
          )}
        </div>
      )}
    </Card>
  );
}
