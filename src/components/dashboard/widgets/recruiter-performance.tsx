"use client";

import { StatCard } from "@/components/ui/stat-card";
import { Briefcase, Users, Calendar, Award } from "lucide-react";

interface PerformanceMetric {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface RecruiterPerformanceProps {
  className?: string;
  metrics?: PerformanceMetric[];
}

const defaultMetrics: PerformanceMetric[] = [
  {
    title: "Assigned Jobs",
    value: 24,
    change: 12,
    changeLabel: "vs last month",
    icon: Briefcase,
  },
  {
    title: "Active Candidates",
    value: 156,
    change: 8,
    changeLabel: "vs last month",
    icon: Users,
  },
  {
    title: "Scheduled Interviews",
    value: 18,
    change: -5,
    changeLabel: "vs last month",
    icon: Calendar,
  },
  {
    title: "Successful Hires",
    value: 7,
    change: 25,
    changeLabel: "vs last month",
    icon: Award,
  },
];

export function RecruiterPerformance({
  className,
  metrics = defaultMetrics,
}: RecruiterPerformanceProps) {
  return (
    <div className={className}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {metrics.map((metric) => (
          <StatCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            changeLabel={metric.changeLabel}
            icon={metric.icon}
          />
        ))}
      </div>
    </div>
  );
}
