"use client";

import {
  Calendar,
  FileText,
  Briefcase,
  TrendingUp,
  Clock,
  CheckCircle,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { ActivityCard } from "@/components/dashboard/widgets/activity-card";
import { RecentList } from "@/components/dashboard/widgets/recent-list";
import { ProgressCard } from "@/components/dashboard/widgets/progress-card";

const stats = [
  {
    title: "Upcoming Interviews",
    value: "3",
    change: 1,
    changeLabel: "vs last week",
    icon: Calendar,
  },
  {
    title: "Assessments Done",
    value: "8",
    change: 2,
    changeLabel: "vs last month",
    icon: FileText,
  },
  {
    title: "Applications",
    value: "12",
    change: 3,
    changeLabel: "vs last month",
    icon: Briefcase,
  },
  {
    title: "Pass Rate",
    value: "75%",
    change: 5,
    changeLabel: "vs last month",
    icon: TrendingUp,
  },
];

const upcomingInterviews = [
  {
    id: "1",
    title: "Technical Interview - Frontend Role",
    description: "Senior Frontend Developer at TechCorp",
    badge: "Tomorrow",
    badgeVariant: "default" as const,
    timestamp: "10:00 AM",
  },
  {
    id: "2",
    title: "System Design Interview",
    description: "Full Stack Developer at StartupXYZ",
    badge: "In 3 days",
    badgeVariant: "secondary" as const,
    timestamp: "2:00 PM",
  },
  {
    id: "3",
    title: "Culture Fit Interview",
    description: "Backend Developer at CompanyInc",
    badge: "Next week",
    badgeVariant: "outline" as const,
    timestamp: "11:00 AM",
  },
];

const recentActivity = [
  {
    id: "1",
    user: "TechCorp",
    initials: "TC",
    action: "invited you for",
    target: "Technical Interview",
    timestamp: "2 hours ago",
    type: "success" as const,
  },
  {
    id: "2",
    user: "You",
    initials: "JD",
    action: "completed assessment for",
    target: "Full Stack Developer",
    timestamp: "1 day ago",
    type: "success" as const,
  },
  {
    id: "3",
    user: "StartupXYZ",
    initials: "SX",
    action: "reviewed your",
    target: "application",
    timestamp: "2 days ago",
    type: "default" as const,
  },
];

export default function CandidatePage() {
  return (
    <div className="space-y-4 sm:space-y-6 overflow-x-hidden">
      <PageHeader
        title="Candidate Dashboard"
        description="Track your interviews, assessments, and applications."
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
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
            title="Profile Completion"
            value={85}
            max={100}
            description="Complete your profile to improve visibility"
          />
          <div className="rounded-lg border border-border bg-card p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="h-4 w-4 text-success" />
              <h3 className="text-sm font-medium">Quick Tips</h3>
            </div>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li className="flex items-start gap-2">
                <Clock className="h-3 w-3 mt-0.5 shrink-0" />
                Update your resume to attract more recruiters
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-3 w-3 mt-0.5 shrink-0" />
                Complete pending assessments to improve your score
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-3 w-3 mt-0.5 shrink-0" />
                Practice with mock interviews before your next one
              </li>
            </ul>
          </div>
        </div>
      </div>

      <RecentList
        title="Upcoming Interviews"
        items={upcomingInterviews}
        viewAllHref="/candidate/interviews"
      />
    </div>
  );
}
