"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  UserPlus,
  Calendar,
  FileText,
  ClipboardCheck,
  CheckCircle,
} from "lucide-react";

type ActivityType =
  | "Candidate Assigned"
  | "Interview Scheduled"
  | "Job Posted"
  | "Assessment Reviewed"
  | "Candidate Hired";

interface RecruiterActivityItem {
  id: string;
  type: ActivityType;
  recruiter: string;
  initials: string;
  timestamp: string;
  relatedJob: string;
}

interface RecruiterActivityProps {
  title: string;
  items: RecruiterActivityItem[];
  viewAllHref?: string;
  className?: string;
}

const activityConfig: Record<
  ActivityType,
  {
    icon: React.ComponentType<{ className?: string }>;
    badgeVariant: "default" | "secondary" | "destructive" | "outline" | "ghost";
    iconBg: string;
  }
> = {
  "Candidate Assigned": {
    icon: UserPlus,
    badgeVariant: "secondary",
    iconBg: "bg-primary/10 text-primary",
  },
  "Interview Scheduled": {
    icon: Calendar,
    badgeVariant: "default",
    iconBg: "bg-cyan-soft text-cyan-deep",
  },
  "Job Posted": {
    icon: FileText,
    badgeVariant: "outline",
    iconBg: "bg-success/10 text-success",
  },
  "Assessment Reviewed": {
    icon: ClipboardCheck,
    badgeVariant: "secondary",
    iconBg: "bg-violet-soft text-violet-deep",
  },
  "Candidate Hired": {
    icon: CheckCircle,
    badgeVariant: "default",
    iconBg: "bg-success/10 text-success",
  },
};

export function RecruiterActivity({
  title,
  items,
  viewAllHref,
  className,
}: RecruiterActivityProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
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
      <CardContent>
        <div className="relative space-y-0">
          {items.map((item, index) => {
            const config = activityConfig[item.type];
            const Icon = config.icon;

            return (
              <div key={item.id} className="flex gap-3">
                <div className="relative flex flex-col items-center">
                  <Avatar size="sm">
                    <AvatarFallback className={cn(config.iconBg)}>
                      <Icon className="h-3 w-3" />
                    </AvatarFallback>
                  </Avatar>
                  {index < items.length - 1 && (
                    <div className="absolute top-6 h-full w-px bg-border" />
                  )}
                </div>

                <div className="min-w-0 flex-1 pb-4">
                  {/* Mobile: stacked layout */}
                  <div className="space-y-1.5 sm:hidden">
                    <div className="flex items-center gap-2">
                      <Badge variant={config.badgeVariant}>
                        {item.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {item.relatedJob}
                    </p>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <span>{item.recruiter}</span>
                      <span className="text-border">·</span>
                      <span>{item.timestamp}</span>
                    </div>
                  </div>

                  {/* Tablet+: inline layout */}
                  <div className="hidden sm:block">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {item.recruiter}
                      </span>
                      <Badge variant={config.badgeVariant}>
                        {item.type}
                      </Badge>
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{item.relatedJob}</span>
                      <span className="text-border">·</span>
                      <span>{item.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
