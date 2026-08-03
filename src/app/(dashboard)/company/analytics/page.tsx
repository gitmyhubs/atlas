"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Filters, type FilterOption } from "@/components/ui/filters";
import { HiringFunnel } from "@/components/dashboard/widgets/hiring-funnel";
import { TopPerformingRoles } from "@/components/dashboard/widgets/top-performing-roles";
import { HiringTrends } from "@/components/dashboard/widgets/hiring-trends";
import { AnalyticsFilters } from "./analytics-filters";
import { AnalyticsEmpty } from "./analytics-empty";
import { Users, Calendar, Briefcase, Clock } from "lucide-react";

const allMetrics = [
  {
    title: "Total Applications",
    value: 342,
    change: 15,
    changeLabel: "vs last month",
    icon: Users,
    department: "Engineering",
    jobPosition: "Senior Frontend Engineer",
  },
  {
    title: "Interviews Conducted",
    value: 48,
    change: 8,
    changeLabel: "vs last month",
    icon: Calendar,
    department: "Product",
    jobPosition: "Product Manager",
  },
  {
    title: "Offers Extended",
    value: 12,
    change: 20,
    changeLabel: "vs last month",
    icon: Briefcase,
    department: "Design",
    jobPosition: "UX Designer",
  },
  {
    title: "Avg Time to Hire",
    value: 18,
    change: -10,
    changeLabel: "vs last month",
    icon: Clock,
    department: "Engineering",
    jobPosition: "Backend Developer",
  },
];

const allTopRoles = [
  { id: "1", name: "Senior Frontend Developer", totalApplicants: 87, interviews: 24, offers: 6 },
  { id: "2", name: "Backend Engineer", totalApplicants: 72, interviews: 18, offers: 4 },
  { id: "3", name: "Product Manager", totalApplicants: 64, interviews: 15, offers: 3 },
  { id: "4", name: "UX Designer", totalApplicants: 53, interviews: 12, offers: 2 },
  { id: "5", name: "DevOps Engineer", totalApplicants: 41, interviews: 9, offers: 2 },
];

const allFunnelStages = [
  { stage: "Applied", count: 342, percentage: 100 },
  { stage: "Screened", count: 218, percentage: 64 },
  { stage: "Interviewed", count: 87, percentage: 25 },
  { stage: "Offered", count: 24, percentage: 7 },
  { stage: "Hired", count: 12, percentage: 4 },
];

const dateRangeOptions = [
  { label: "All Time", value: "" },
  { label: "Last 7 Days", value: "7" },
  { label: "Last 14 Days", value: "14" },
  { label: "Last 30 Days", value: "30" },
  { label: "Last 60 Days", value: "60" },
  { label: "Last 90 Days", value: "90" },
];

export default function CompanyAnalyticsPage() {
  const [dateRange, setDateRange] = useState("");
  const [department, setDepartment] = useState("");
  const [jobPosition, setJobPosition] = useState("");

  const activeFilters = useMemo(() => {
    const filters: FilterOption[] = [];
    if (dateRange) {
      const label = dateRangeOptions.find((o) => o.value === dateRange)?.label ?? dateRange;
      filters.push({ label: `Date: ${label}`, value: `date:${dateRange}` });
    }
    if (department) {
      filters.push({ label: `Department: ${department}`, value: `dept:${department}` });
    }
    if (jobPosition) {
      filters.push({ label: `Position: ${jobPosition}`, value: `pos:${jobPosition}` });
    }
    return filters;
  }, [dateRange, department, jobPosition]);

  const metrics = useMemo(() => {
    let result = [...allMetrics];
    if (department) result = result.filter((m) => m.department === department);
    if (jobPosition) result = result.filter((m) => m.jobPosition === jobPosition);
    return result;
  }, [department, jobPosition]);

  const topRoles = useMemo(() => {
    if (!jobPosition) return allTopRoles;
    return allTopRoles.filter((r) =>
      r.name.toLowerCase().includes(jobPosition.toLowerCase())
    );
  }, [jobPosition]);

  const funnelStages = useMemo(() => {
    if (!department && !jobPosition) return allFunnelStages;
    const scale = department === "Engineering" ? 1.2 : department ? 0.6 : 1;
    return allFunnelStages.map((s) => ({
      ...s,
      count: Math.round(s.count * scale),
      percentage: s.percentage,
    }));
  }, [department, jobPosition]);

  const handleRemoveFilter = (value: string) => {
    const [type] = value.split(":");
    if (type === "date") setDateRange("");
    if (type === "dept") setDepartment("");
    if (type === "pos") setJobPosition("");
  };

  const resetFilters = () => {
    setDateRange("");
    setDepartment("");
    setJobPosition("");
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="Analytics"
        description="View your hiring analytics and insights."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <AnalyticsFilters
          dateRange={dateRange}
          department={department}
          jobPosition={jobPosition}
          onDateRangeChange={setDateRange}
          onDepartmentChange={setDepartment}
          onJobPositionChange={setJobPosition}
          onReset={resetFilters}
        />
      </div>

      {activeFilters.length > 0 && (
        <Filters
          filters={activeFilters}
          onRemove={handleRemoveFilter}
          onClearAll={resetFilters}
        />
      )}

      {metrics.length === 0 ? (
        <AnalyticsEmpty hasFilters={activeFilters.length > 0} onClearFilters={resetFilters} />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {metrics.map((metric) => (
              <StatCard
                key={metric.title}
                title={metric.title}
                value={String(metric.value)}
                change={metric.change}
                changeLabel={metric.changeLabel}
                icon={metric.icon}
              />
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            <HiringFunnel title="Hiring Funnel" stages={funnelStages} />
            <TopPerformingRoles title="Top Performing Roles" roles={topRoles} />
          </div>

          <HiringTrends />
        </>
      )}
    </div>
  );
}
