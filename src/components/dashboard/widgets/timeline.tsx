"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp: string;
  icon?: React.ComponentType<{ className?: string }>;
  status?: "completed" | "pending" | "active";
}

interface TimelineProps {
  title: string;
  items: TimelineItem[];
  className?: string;
}

const statusColors: Record<string, string> = {
  completed: "bg-success",
  pending: "bg-muted-foreground",
  active: "bg-primary",
};

export function Timeline({ title, items, className }: TimelineProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-4">
          {items.map((item, index) => (
            <div key={item.id} className="flex gap-3">
              <div className="relative flex flex-col items-center">
                <div
                  className={cn(
                    "h-2 w-2 rounded-full",
                    statusColors[item.status || "completed"]
                  )}
                />
                {index < items.length - 1 && (
                  <div className="absolute top-2 h-full w-px bg-border" />
                )}
              </div>
              <div className="min-w-0 flex-1 pb-4">
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                {item.description && (
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
