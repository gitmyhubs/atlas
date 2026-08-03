"use client";

import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { HiringFunnel } from "@/components/dashboard/widgets/hiring-funnel";
import { TopPerformingRoles } from "@/components/dashboard/widgets/top-performing-roles";
import { HiringTrends } from "@/components/dashboard/widgets/hiring-trends";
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

const topRoles = [
  {
    id: "1",
    name: "Senior Frontend Developer",
    totalApplicants: 87,
    interviews: 24,
    offers: 6,
  },
  {
    id: "2",
    name: "Backend Engineer",
    totalApplicants: 72,
    interviews: 18,
    offers: 4,
  },
  {
    id: "3",
    name: "Product Manager",
    totalApplicants: 64,
    interviews: 15,
    offers: 3,
  },
  {
    id: "4",
    name: "UX Designer",
    totalApplicants: 53,
    interviews: 12,
    offers: 2,
  },
  {
    id: "5",
    name: "DevOps Engineer",
    totalApplicants: 41,
    interviews: 9,
    offers: 2,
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

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <HiringFunnel title="Hiring Funnel" stages={funnelStages} />
        <TopPerformingRoles title="Top Performing Roles" roles={topRoles} />
      </div>

      <HiringTrends />
    </div>
  );
}
