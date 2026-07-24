"use client";

import {
  Users,
  Briefcase,
  Calendar,
  BarChart3,
  Clock,
  Plus,
  UserPlus,
  FileText,
  MessageSquare,
  CheckCircle,
  ArrowRight,
  Target,
  Award,
  Eye,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PostJobModal } from "@/components/post-job-modal";

import { ActivityCard } from "@/components/dashboard/widgets/activity-card";
import { RecentList } from "@/components/dashboard/widgets/recent-list";
import { ProgressCard } from "@/components/dashboard/widgets/progress-card";
import { QuickActionsCard } from "@/components/dashboard/widgets/quick-actions-card";
import { AnalyticsCard } from "@/components/dashboard/widgets/analytics-card";

import { HiringPipeline } from "@/components/dashboard/widgets/hiring-pipeline";
import { NotificationsPanel } from "@/components/dashboard/widgets/notifications-panel";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  {
    title: "Total Applicants",
    value: "342",
    change: 15,
    changeLabel: "vs last month",
    icon: Users,
  },
  {
    title: "Open Positions",
    value: "8",
    change: 2,
    changeLabel: "vs last month",
    icon: Briefcase,
  },
  {
    title: "Interviews Scheduled",
    value: "24",
    change: 12,
    changeLabel: "vs last month",
    icon: Calendar,
  },
  {
    title: "Offer Acceptance",
    value: "87%",
    change: 5,
    changeLabel: "vs last month",
    icon: Target,
  },
];

const recentActivity = [
  {
    id: "1",
    user: "HR Team",
    initials: "HR",
    action: "posted new job:",
    target: "Senior React Developer",
    timestamp: "2 hours ago",
    type: "default" as const,
  },
  {
    id: "2",
    user: "Sarah Chen",
    initials: "SC",
    action: "accepted offer for",
    target: "Product Manager",
    timestamp: "5 hours ago",
    type: "success" as const,
  },
  {
    id: "3",
    user: "System",
    initials: "SY",
    action: "generated",
    target: "weekly hiring report",
    timestamp: "1 day ago",
    type: "default" as const,
  },
  {
    id: "4",
    user: "Interview Panel",
    initials: "IP",
    action: "completed interview for",
    target: "UX Designer position",
    timestamp: "1 day ago",
    type: "default" as const,
  },
  {
    id: "5",
    user: "Alex Kim",
    initials: "AK",
    action: "declined offer for",
    target: "DevOps Engineer",
    timestamp: "2 days ago",
    type: "error" as const,
  },
];

const upcomingInterviews = [
  {
    id: "1",
    title: "John Smith - Technical Round",
    description: "Senior React Developer - Panel: Dev Team",
    badge: "Today",
    badgeVariant: "destructive" as const,
    timestamp: "2:00 PM",
  },
  {
    id: "2",
    title: "Emily Davis - Culture Fit",
    description: "Product Manager - Panel: Leadership",
    badge: "Tomorrow",
    badgeVariant: "default" as const,
    timestamp: "10:00 AM",
  },
  {
    id: "3",
    title: "Mike Johnson - System Design",
    description: "Backend Developer - Panel: Engineering",
    badge: "In 2 days",
    badgeVariant: "secondary" as const,
    timestamp: "3:00 PM",
  },
  {
    id: "4",
    title: "Lisa Wang - Portfolio Review",
    description: "UX Designer - Panel: Design Lead",
    badge: "In 3 days",
    badgeVariant: "secondary" as const,
    timestamp: "11:00 AM",
  },
  {
    id: "5",
    title: "David Lee - Final Round",
    description: "DevOps Engineer - Panel: CTO",
    badge: "Next week",
    badgeVariant: "outline" as const,
    timestamp: "9:30 AM",
  },
];

const activeJobs = [
  {
    id: "1",
    title: "Senior React Developer",
    description: "Engineering - 24 applicants - Posted 3d ago",
    badge: "24 applicants",
    badgeVariant: "default" as const,
    timestamp: "Active",
  },
  {
    id: "2",
    title: "Product Manager",
    description: "Product - 18 applicants - Posted 1w ago",
    badge: "18 applicants",
    badgeVariant: "default" as const,
    timestamp: "Active",
  },
  {
    id: "3",
    title: "UX Designer",
    description: "Design - 32 applicants - Posted 2w ago",
    badge: "32 applicants",
    badgeVariant: "default" as const,
    timestamp: "Active",
  },
  {
    id: "4",
    title: "DevOps Engineer",
    description: "Infrastructure - 12 applicants - Posted 2w ago",
    badge: "12 applicants",
    badgeVariant: "secondary" as const,
    timestamp: "Active",
  },
  {
    id: "5",
    title: "Backend Developer",
    description: "Engineering - 8 applicants - Posted 1m ago",
    badge: "Paused",
    badgeVariant: "outline" as const,
    timestamp: "Paused",
  },
];

const notifications = [
  {
    id: "1",
    title: "New application received",
    description: "John Smith applied for Senior React Developer",
    timestamp: "5m ago",
    type: "info" as const,
  },
  {
    id: "2",
    title: "Interview scheduled",
    description: "Emily Davis - Culture Fit round confirmed for tomorrow",
    timestamp: "1h ago",
    type: "success" as const,
  },
  {
    id: "3",
    title: "Offer deadline approaching",
    description: "Sarah Chen's offer expires in 2 days",
    timestamp: "2h ago",
    type: "warning" as const,
  },
  {
    id: "4",
    title: "Candidate declined",
    description: "Alex Kim declined the DevOps Engineer offer",
    timestamp: "1d ago",
    type: "error" as const,
  },
  {
    id: "5",
    title: "Report ready",
    description: "Monthly hiring report for June is available",
    timestamp: "2d ago",
    type: "info" as const,
    read: true,
  },
];

const hiringPipeline = [
  { stage: "Applied", count: 342, percentage: 100 },
  { stage: "Screened", count: 186, percentage: 54 },
  { stage: "Phone Interview", count: 78, percentage: 23 },
  { stage: "Technical", count: 42, percentage: 12 },
  { stage: "On-site / Final", count: 24, percentage: 7 },
  { stage: "Offer Extended", count: 12, percentage: 3.5 },
  { stage: "Hired", count: 8, percentage: 2.3 },
];

const monthlyHires = [
  { month: "Jan", hires: 4, applications: 42 },
  { month: "Feb", hires: 6, applications: 56 },
  { month: "Mar", hires: 5, applications: 48 },
  { month: "Apr", hires: 8, applications: 72 },
  { month: "May", hires: 7, applications: 64 },
  { month: "Jun", hires: 10, applications: 88 },
];

const departmentDistribution = [
  { name: "Engineering", value: 42, color: "hsl(var(--chart-1))" },
  { name: "Product", value: 18, color: "hsl(var(--chart-2))" },
  { name: "Design", value: 15, color: "hsl(var(--chart-3))" },
  { name: "Data", value: 12, color: "hsl(var(--chart-4))" },
  { name: "Other", value: 13, color: "hsl(var(--chart-5))" },
];

const sourceBreakdown = [
  { source: "LinkedIn", count: 128, percentage: 37 },
  { source: "Company Site", count: 86, percentage: 25 },
  { source: "Referrals", count: 68, percentage: 20 },
  { source: "Indeed", count: 42, percentage: 12 },
  { source: "Other", count: 18, percentage: 5 },
];

const teamHiringGoals = [
  { team: "Engineering", hired: 6, goal: 10 },
  { team: "Product", hired: 2, goal: 3 },
  { team: "Design", hired: 2, goal: 4 },
  { team: "Data", hired: 1, goal: 2 },
];

const quickActions = [
  {
    label: "Post Job",
    href: "/company/jobs",
    icon: Plus,
    description: "New listing",
  },
  {
    label: "Review Apps",
    href: "/company/applications",
    icon: FileText,
    description: "12 pending",
  },
  {
    label: "Schedule",
    href: "/company/calendar",
    icon: Calendar,
    description: "Interviews",
  },
  {
    label: "Team",
    href: "/company/team",
    icon: UserPlus,
    description: "Manage",
  },
  {
    label: "Analytics",
    href: "/company/analytics",
    icon: BarChart3,
    description: "Insights",
  },
  {
    label: "Messages",
    href: "/company/messages",
    icon: MessageSquare,
    description: "3 unread",
  },
];

export default function CompanyPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="Company Dashboard"
        description="Overview of your hiring pipeline, team, and key metrics."
        action={<PostJobModal />}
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
            viewAllHref="/company/analytics"
          />
        </div>
        <div className="space-y-4">
          <ProgressCard
            title="Monthly Hiring Goal"
            value={68}
            max={100}
            description="68% of this month's target achieved"
          />
          <ProgressCard
            title="Team Expansion"
            value={11}
            max={19}
            description="11 of 19 open roles filled this quarter"
          />
          <NotificationsPanel
            title="Notifications"
            items={notifications}
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <HiringPipeline
            title="Hiring Pipeline"
            stages={hiringPipeline}
          />
        </div>
        <QuickActionsCard
          title="Quick Actions"
          actions={quickActions}
        />
      </div>

      <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        <RecentList
          title="Upcoming Interviews"
          items={upcomingInterviews}
          viewAllHref="/company/analytics"
        />
        <RecentList
          title="Active Jobs"
          items={activeJobs}
          viewAllHref="/company/jobs"
        />
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-xs font-medium sm:text-sm">
              Team Hiring Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 sm:space-y-4">
              {teamHiringGoals.map((goal) => (
                <div key={goal.team} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-foreground sm:text-sm">
                      {goal.team}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {goal.hired}/{goal.goal} hired
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          Math.round((goal.hired / goal.goal) * 100),
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <div className="px-3 pb-3 sm:px-4 sm:pb-4">
            <a
              href="/company/team"
              className="inline-flex min-h-11 items-center gap-1.5 text-xs font-medium text-primary hover:underline sm:text-sm"
            >
              View all teams
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </a>
          </div>
        </Card>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Monthly Hiring Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-55 sm:h-70 md:h-75">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyHires}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="month"
                    className="text-xs"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <YAxis
                    className="text-xs"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="applications"
                    stroke="hsl(var(--chart-2))"
                    fill="hsl(var(--chart-2))"
                    fillOpacity={0.15}
                    strokeWidth={2}
                    name="Applications"
                  />
                  <Area
                    type="monotone"
                    dataKey="hires"
                    stroke="hsl(var(--chart-1))"
                    fill="hsl(var(--chart-1))"
                    fillOpacity={0.2}
                    strokeWidth={2}
                    name="Hires"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-3 sm:mt-4 sm:gap-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-[hsl(var(--chart-1))]" />
                <span className="text-xs text-muted-foreground">Hires</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-[hsl(var(--chart-2))]" />
                <span className="text-xs text-muted-foreground">Applications</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Department Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-55 sm:h-70 md:h-75">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius="30%"
                    outerRadius="80%"
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {departmentDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:mt-4 sm:gap-4">
              {departmentDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {item.name} ({item.value}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Application Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sourceBreakdown.map((item) => (
                <div key={item.source} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-foreground sm:text-sm">
                      {item.source}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-foreground sm:text-sm">
                        {item.count}
                      </span>
                      <span className="text-[10px] text-muted-foreground sm:text-xs">
                        {item.percentage}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-2 lg:grid-cols-2">
          <AnalyticsCard
            title="Avg. Time to Hire"
            value="18 days"
            change={-10}
            icon={Clock}
            description="Improved by 2 days"
          />
          <AnalyticsCard
            title="Candidate Satisfaction"
            value="4.6/5"
            change={8}
            icon={Award}
            description="Based on 128 reviews"
          />
          <AnalyticsCard
            title="Interview Pass Rate"
            value="62%"
            change={5}
            icon={CheckCircle}
            description="Technical rounds"
          />
          <AnalyticsCard
            title="Job Page Views"
            value="12.4K"
            change={22}
            icon={Eye}
            description="Last 30 days"
          />
        </div>
      </div>
    </div>
  );
}
