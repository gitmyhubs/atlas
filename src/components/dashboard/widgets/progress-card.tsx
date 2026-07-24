"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProgressCardProps {
  title: string;
  value: number;
  max?: number;
  description?: string;
  showPercentage?: boolean;
  className?: string;
}

export function ProgressCard({
  title,
  value,
  max = 100,
  description,
  showPercentage = true,
  className,
}: ProgressCardProps) {
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-3 sm:px-4 pt-3 sm:pt-4">
        <CardTitle className="text-xs font-medium sm:text-sm">{title}</CardTitle>
        {showPercentage && (
          <span className="text-xs font-medium text-foreground sm:text-sm">
            {percentage}%
          </span>
        )}
      </CardHeader>
      <CardContent className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
        {description && (
          <p className="mt-2 text-[11px] text-muted-foreground sm:text-xs">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
