"use client";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatisticsCardProps {
  label: string;
  value: string | number;
  icon?: React.ComponentType<{ className?: string }>;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
}

export function StatisticsCard({
  label,
  value,
  icon: Icon,
  trend,
  trendValue,
  className,
}: StatisticsCardProps) {
  return (
    <Card className={cn("p-4", className)}>
      <div className="flex items-center gap-4">
        {Icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
            <Icon className="h-5 w-5 text-muted-foreground" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-xl font-semibold tracking-tight text-foreground">
            {value}
          </p>
        </div>
        {trend && trendValue && (
          <span
            className={cn(
              "text-xs font-medium",
              trend === "up" && "text-success",
              trend === "down" && "text-error",
              trend === "neutral" && "text-muted-foreground"
            )}
          >
            {trendValue}
          </span>
        )}
      </div>
    </Card>
  );
}
