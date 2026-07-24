"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface QuickAction {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  description?: string;
}

interface QuickActionsCardProps {
  title: string;
  actions: QuickAction[];
  className?: string;
}

export function QuickActionsCard({
  title,
  actions,
  className,
}: QuickActionsCardProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center transition-colors hover:bg-muted"
            >
              {action.icon && (
                <action.icon className="h-5 w-5 text-muted-foreground" />
              )}
              <span className="text-xs font-medium text-foreground">
                {action.label}
              </span>
              {action.description && (
                <span className="text-[11px] text-muted-foreground">
                  {action.description}
                </span>
              )}
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
