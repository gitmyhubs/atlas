"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface ActivityItem {
  id: string;
  user: string;
  initials: string;
  action: string;
  target?: string;
  timestamp: string;
  type?: "default" | "success" | "warning" | "error";
}

interface ActivityCardProps {
  title: string;
  items: ActivityItem[];
  viewAllHref?: string;
  className?: string;
}

const typeColors: Record<string, string> = {
  default: "bg-muted",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  error: "bg-error/10 text-error",
};

export function ActivityCard({
  title,
  items,
  viewAllHref,
  className,
}: ActivityCardProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {viewAllHref && (
          <a
            href={viewAllHref}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-xs text-muted-foreground hover:text-foreground"
          >
            View all
          </a>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-3 sm:space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex items-start gap-2.5 sm:gap-3">
              <Avatar size="sm">
                <AvatarFallback className={cn(typeColors[item.type || "default"])}>
                  {item.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm">
                  <span className="font-medium text-foreground">{item.user}</span>{" "}
                  <span className="text-muted-foreground">{item.action}</span>
                  {item.target && (
                    <span className="font-medium text-foreground">
                      {" "}
                      {item.target}
                    </span>
                  )}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground sm:text-xs">{item.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
