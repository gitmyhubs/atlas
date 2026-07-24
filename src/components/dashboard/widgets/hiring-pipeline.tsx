"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface PipelineStage {
  stage: string;
  count: number;
  percentage: number;
  color?: string;
}

interface HiringPipelineProps {
  title: string;
  stages: PipelineStage[];
  className?: string;
}

export function HiringPipeline({
  title,
  stages,
  className,
}: HiringPipelineProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader>
        <CardTitle className="text-xs font-medium sm:text-sm">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 sm:space-y-4">
          {stages.map((item, index) => (
            <div key={item.stage} className="space-y-1.5 sm:space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-medium text-white",
                      index === stages.length - 1
                        ? "bg-success"
                        : index === 0
                          ? "bg-primary"
                          : "bg-muted-foreground"
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="text-xs font-medium text-foreground sm:text-sm">
                    {item.stage}
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-xs font-semibold text-foreground sm:text-sm">
                    {item.count}
                  </span>
                  <span className="text-[10px] text-muted-foreground sm:text-xs">
                    {item.percentage}%
                  </span>
                </div>
              </div>
              <div className="ml-7 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    index === stages.length - 1
                      ? "bg-success"
                      : index === 0
                        ? "bg-primary"
                        : "bg-primary/60"
                  )}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
