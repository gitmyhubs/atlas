"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface AnalyticsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ComponentType<{ className?: string }>;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export function AnalyticsCard({
  title,
  value,
  change,
  icon: Icon,
  description,
  children,
  className,
}: AnalyticsCardProps) {
  const trend =
    change && change > 0 ? "up" : change && change < 0 ? "down" : "neutral";

  return (
    <Card className={cn("min-w-0", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {Icon && (
          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
        )}
      </CardHeader>
      <CardContent>
        <div className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
          {value}
        </div>
        {(change !== undefined || description) && (
          <div className="mt-1 flex items-center gap-2">
            {change !== undefined && (
              <span
                className={cn(
                  "inline-flex items-center gap-1 text-xs font-medium",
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
              <span className="text-xs text-muted-foreground">{description}</span>
            )}
          </div>
        )}
        {children}
      </CardContent>
    </Card>
  );
}
