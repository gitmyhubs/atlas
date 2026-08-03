"use client";

import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { HiringFunnel } from "@/components/dashboard/widgets/hiring-funnel";
import { Users, Calendar, Briefcase, Clock } from "lucide-react";

const metrics = [
  {
    title: "Total Applications",
    value: "342",
    change: 15,
    changeLabel: "vs last month",
    icon: Users,
  },
  {
    title: "Interviews Conducted",
    value: "48",
    change: 8,
    changeLabel: "vs last month",
    icon: Calendar,
  },
  {
    title: "Offers Extended",
    value: "12",
    change: 20,
    changeLabel: "vs last month",
    icon: Briefcase,
  },
  {
    title: "Avg Time to Hire",
    value: "18 days",
    change: -10,
    changeLabel: "vs last month",
    icon: Clock,
  },
];

const funnelStages = [
  { stage: "Applied", count: 342, percentage: 100 },
  { stage: "Screened", count: 218, percentage: 64 },
  { stage: "Interviewed", count: 87, percentage: 25 },
  { stage: "Offered", count: 24, percentage: 7 },
  { stage: "Hired", count: 12, percentage: 4 },
];

export default function CompanyAnalyticsPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="Analytics"
        description="View your hiring analytics and insights."
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {metrics.map((metric) => (
          <StatCard key={metric.title} {...metric} />
        ))}
      </div>

      <HiringFunnel title="Hiring Funnel" stages={funnelStages} />
    </div>
  );
}
