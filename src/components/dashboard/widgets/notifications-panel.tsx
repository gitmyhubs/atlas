"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: "info" | "success" | "warning" | "error";
  read?: boolean;
}

interface NotificationsPanelProps {
  title: string;
  items: NotificationItem[];
  className?: string;
}

const typeIndicators: Record<string, string> = {
  info: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
};

const typeIcons: Record<string, string> = {
  info: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  error: "bg-error/10 text-error",
};

export function NotificationsPanel({
  title,
  items,
  className,
}: NotificationsPanelProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 px-3 sm:px-4 pt-3 sm:pt-4">
        <CardTitle className="text-xs font-medium sm:text-sm">{title}</CardTitle>
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary sm:text-xs">
          {items.filter((i) => !i.read).length} new
        </span>
      </CardHeader>
      <CardContent className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="space-y-1.5 sm:space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className={cn(
                "relative flex gap-2.5 rounded-md px-2 py-2.5 transition-colors hover:bg-muted/50 sm:py-1.5",
                !item.read && "bg-muted/30"
              )}
            >
              <Avatar size="sm">
                <AvatarFallback className={cn(typeIcons[item.type])}>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      typeIndicators[item.type]
                    )}
                  />
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-foreground sm:text-sm">
                  {item.title}
                </p>
                <p className="text-[11px] text-muted-foreground sm:text-xs">
                  {item.description}
                </p>
              </div>
              <span className="shrink-0 text-[10px] text-muted-foreground sm:text-xs">
                {item.timestamp}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
