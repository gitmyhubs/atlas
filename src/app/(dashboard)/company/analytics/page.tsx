"use client";

import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnalyticsCard } from "@/components/dashboard/widgets/analytics-card";
import { TrendingUp, Users, Calendar, Briefcase } from "lucide-react";

const metrics = [
  { title: "Total Applications", value: "342", change: 15, icon: Users },
  { title: "Interviews Conducted", value: "48", change: 8, icon: Calendar },
  { title: "Offers Extended", value: "12", change: 20, icon: Briefcase },
  { title: "Avg Time to Hire", value: "18 days", change: -10, icon: TrendingUp },
];

const topRoles = [
  { role: "Senior React Developer", applicants: 24, interviews: 8, offers: 2 },
  { role: "Product Manager", applicants: 18, interviews: 6, offers: 1 },
  { role: "UX Designer", applicants: 32, interviews: 10, offers: 3 },
  { role: "DevOps Engineer", applicants: 12, interviews: 4, offers: 1 },
];

export default function CompanyAnalyticsPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="Analytics"
        description="View your hiring analytics and insights."
      />

      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 sm:gap-4">
        {metrics.map((metric) => (
          <AnalyticsCard key={metric.title} {...metric} />
        ))}
      </div>

      <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Top Performing Roles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topRoles.map((role) => (
                <div key={role.role} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{role.role}</p>
                    <span className="text-xs text-muted-foreground">{role.applicants} applicants</span>
                  </div>
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>{role.interviews} interviews</span>
                    <span>{role.offers} offers</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Hiring Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { stage: "Applied", count: 342, percentage: 100 },
                { stage: "Screened", count: 120, percentage: 35 },
                { stage: "Interviewed", count: 48, percentage: 14 },
                { stage: "Offered", count: 12, percentage: 3.5 },
                { stage: "Hired", count: 8, percentage: 2.3 },
              ].map((item) => (
                <div key={item.stage} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{item.stage}</span>
                    <span className="text-sm font-medium text-foreground">{item.count}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
