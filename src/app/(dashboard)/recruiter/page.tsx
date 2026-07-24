"use client";

import {
  Users,
  Calendar,
  FileText,
  TrendingUp,
  Clock,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { ActivityCard } from "@/components/dashboard/widgets/activity-card";
import { RecentList } from "@/components/dashboard/widgets/recent-list";
import { ProgressCard } from "@/components/dashboard/widgets/progress-card";

const stats = [
  {
    title: "Active Candidates",
    value: "142",
    change: 12,
    changeLabel: "vs last month",
    icon: Users,
  },
  {
    title: "Scheduled Interviews",
    value: "18",
    change: 5,
    changeLabel: "vs last week",
    icon: Calendar,
  },
  {
    title: "Pending Reviews",
    value: "24",
    change: -3,
    changeLabel: "vs last week",
    icon: FileText,
  },
  {
    title: "Hiring Rate",
    value: "32%",
    change: 8,
    changeLabel: "vs last month",
    icon: TrendingUp,
  },
];

const recentActivity = [
  {
    id: "1",
    user: "Sarah Chen",
    initials: "SC",
    action: "passed technical assessment for",
    target: "Senior Frontend",
    timestamp: "1 hour ago",
    type: "success" as const,
  },
  {
    id: "2",
    user: "Marcus Johnson",
    initials: "MJ",
    action: "scheduled interview with",
    target: "Emily Rodriguez",
    timestamp: "3 hours ago",
    type: "default" as const,
  },
  {
    id: "3",
    user: "Alex Kim",
    initials: "AK",
    action: "failed assessment for",
    target: "Backend Developer",
    timestamp: "5 hours ago",
    type: "error" as const,
  },
  {
    id: "4",
    user: "Priya Patel",
    initials: "PP",
    action: "submitted feedback for",
    target: "DevOps Engineer",
    timestamp: "8 hours ago",
    type: "success" as const,
  },
];

const topCandidates = [
  {
    id: "1",
    title: "Sarah Chen",
    description: "Senior Frontend Developer - 92% assessment score",
    badge: "Top",
    badgeVariant: "default" as const,
    timestamp: "Score: 92%",
  },
  {
    id: "2",
    title: "Marcus Johnson",
    description: "Product Manager - 88% assessment score",
    badge: "Strong",
    badgeVariant: "secondary" as const,
    timestamp: "Score: 88%",
  },
  {
    id: "3",
    title: "Priya Patel",
    description: "DevOps Engineer - 85% assessment score",
    badge: "Strong",
    badgeVariant: "secondary" as const,
    timestamp: "Score: 85%",
  },
  {
    id: "4",
    title: "Jordan Lee",
    description: "Full Stack Developer - 82% assessment score",
    badge: "Good",
    badgeVariant: "outline" as const,
    timestamp: "Score: 82%",
  },
];

export default function RecruiterPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Recruiter Dashboard"
        description="Manage your recruitment pipeline and candidates."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ActivityCard
            title="Recent Activity"
            items={recentActivity}
          />
        </div>
        <div className="space-y-4">
          <ProgressCard
            title="Monthly Hiring Goal"
            value={68}
            max={100}
            description="68 of 100 target positions filled"
          />
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <h3 className="text-sm font-medium">Pipeline Summary</h3>
            </div>
            <div className="space-y-3">
              {[
                { stage: "Applied", count: 142, color: "bg-primary" },
                { stage: "Screening", count: 45, color: "bg-violet" },
                { stage: "Interview", count: 18, color: "bg-cyan" },
                { stage: "Offer", count: 8, color: "bg-success" },
              ].map((item) => (
                <div key={item.stage} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${item.color}`} />
                    <span className="text-sm text-muted-foreground">{item.stage}</span>
                  </div>
                  <span className="text-sm font-medium text-foreground">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <RecentList
        title="Top Candidates"
        items={topCandidates}
        viewAllHref="/recruiter/candidates"
      />
    </div>
  );
}
