"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Role {
  id: string;
  name: string;
  totalApplicants: number;
  interviews: number;
  offers: number;
}

interface TopPerformingRolesProps {
  title: string;
  roles: Role[];
  className?: string;
}

export function TopPerformingRoles({
  title,
  roles,
  className,
}: TopPerformingRolesProps) {
  const maxApplicants = Math.max(...roles.map((r) => r.totalApplicants));

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 px-3 sm:px-4 pt-3 sm:pt-4">
        <CardTitle className="text-xs font-medium sm:text-sm">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="space-y-1.5 sm:space-y-2">
          {roles.map((role) => (
            <div
              key={role.id}
              className="flex flex-col gap-2 rounded-md px-2 py-2.5 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-1.5"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-foreground sm:text-sm">
                  {role.name}
                </p>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted sm:mt-1.5">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{
                      width: `${(role.totalApplicants / maxApplicants) * 100}%`,
                    }}
                  />
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3 pl-0 sm:pl-4">
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-muted-foreground sm:text-xs">
                    Applicants
                  </span>
                  <span className="text-xs font-semibold text-foreground sm:text-sm">
                    {role.totalApplicants}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-muted-foreground sm:text-xs">
                    Interviews
                  </span>
                  <span className="text-xs font-semibold text-foreground sm:text-sm">
                    {role.interviews}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-muted-foreground sm:text-xs">
                    Offers
                  </span>
                  <span className="text-xs font-semibold text-foreground sm:text-sm">
                    {role.offers}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
