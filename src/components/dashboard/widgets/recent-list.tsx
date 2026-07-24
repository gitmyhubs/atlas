"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface RecentItem {
  id: string;
  title: string;
  description?: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "destructive" | "outline";
  timestamp?: string;
}

interface RecentListProps {
  title: string;
  items: RecentItem[];
  viewAllHref?: string;
  className?: string;
}

export function RecentList({ title, items, viewAllHref, className }: RecentListProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 px-3 sm:px-4 pt-3 sm:pt-4">
        <CardTitle className="text-xs font-medium sm:text-sm">{title}</CardTitle>
        {viewAllHref && (
          <a
            href={viewAllHref}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-xs text-muted-foreground hover:text-foreground touch-manipulation"
          >
            View all
          </a>
        )}
      </CardHeader>
      <CardContent className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="space-y-1.5 sm:space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-2 rounded-md px-2 py-2.5 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-1.5"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-foreground sm:text-sm">
                  {item.title}
                </p>
                {item.description && (
                  <p className="truncate text-[11px] text-muted-foreground sm:text-xs">
                    {item.description}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-2 pl-0 sm:pl-4">
                {item.badge && (
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium sm:text-xs",
                      item.badgeVariant === "secondary" && "bg-muted text-muted-foreground",
                      item.badgeVariant === "destructive" && "bg-error/10 text-error",
                      item.badgeVariant === "outline" && "border border-border text-foreground",
                      (!item.badgeVariant || item.badgeVariant === "default") && "bg-primary/10 text-primary"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
                {item.timestamp && (
                  <span className="shrink-0 text-[10px] text-muted-foreground sm:text-xs">
                    {item.timestamp}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
