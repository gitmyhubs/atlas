"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FunnelStage {
  stage: string;
  count: number;
  percentage: number;
}

interface HiringFunnelProps {
  title: string;
  stages: FunnelStage[];
  className?: string;
}

export function HiringFunnel({
  title,
  stages,
  className,
}: HiringFunnelProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader>
        <CardTitle className="text-xs font-medium sm:text-sm">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 sm:space-y-4">
          {stages.map((item) => (
            <div key={item.stage} className="space-y-1.5 sm:space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-foreground sm:text-sm">
                  {item.stage}
                </span>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-xs font-semibold text-foreground sm:text-sm">
                    {item.count}
                  </span>
                  <span className="text-[10px] text-muted-foreground sm:text-xs">
                    {item.percentage}%
                  </span>
                </div>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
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
