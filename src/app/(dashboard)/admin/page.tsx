"use client";

import {
  Users,
  Building2,
  CreditCard,
  Activity,
  Shield,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { ActivityCard } from "@/components/dashboard/widgets/activity-card";
import { RecentList } from "@/components/dashboard/widgets/recent-list";
import { QuickActionsCard } from "@/components/dashboard/widgets/quick-actions-card";

const stats = [
  {
    title: "Total Users",
    value: "1,284",
    change: 12,
    changeLabel: "vs last month",
    icon: Users,
  },
  {
    title: "Active Companies",
    value: "86",
    change: 8,
    changeLabel: "vs last month",
    icon: Building2,
  },
  {
    title: "Monthly Revenue",
    value: "$48,200",
    change: 15,
    changeLabel: "vs last month",
    icon: CreditCard,
  },
  {
    title: "Platform Uptime",
    value: "99.9%",
    change: 0,
    changeLabel: "vs last month",
    icon: Activity,
  },
];

const recentActivity = [
  {
    id: "1",
    user: "TechCorp Inc",
    initials: "TC",
    action: "upgraded to",
    target: "Enterprise Plan",
    timestamp: "1 hour ago",
    type: "success" as const,
  },
  {
    id: "2",
    user: "System",
    initials: "SY",
    action: "automated backup",
    target: "completed",
    timestamp: "3 hours ago",
    type: "default" as const,
  },
  {
    id: "3",
    user: "Sarah Chen",
    initials: "SC",
    action: "reported a bug in",
    target: "Assessment Module",
    timestamp: "5 hours ago",
    type: "warning" as const,
  },
  {
    id: "4",
    user: "StartupXYZ",
    initials: "SX",
    action: "registered as",
    target: "new company",
    timestamp: "8 hours ago",
    type: "default" as const,
  },
];

const pendingActions = [
  {
    id: "1",
    title: "Review company verification requests",
    description: "3 companies awaiting approval",
    badge: "3 pending",
    badgeVariant: "default" as const,
  },
  {
    id: "2",
    title: "Approve subscription upgrades",
    description: "2 upgrade requests pending",
    badge: "2 pending",
    badgeVariant: "secondary" as const,
  },
  {
    id: "3",
    title: "Review flagged content",
    description: "1 assessment flagged for review",
    badge: "1 pending",
    badgeVariant: "destructive" as const,
  },
];

const quickActions = [
  { label: "Manage Users", href: "/admin/users", icon: Users },
  { label: "Companies", href: "/admin/companies", icon: Building2 },
  { label: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
  { label: "System Health", href: "/admin/system", icon: Activity },
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Dashboard"
        description="Platform administration and management overview."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ActivityCard
            title="Recent Platform Activity"
            items={recentActivity}
          />
        </div>
        <QuickActionsCard title="Quick Actions" actions={quickActions} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <RecentList
          title="Pending Actions"
          items={pendingActions}
        />
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">System Status</h3>
          </div>
          <div className="space-y-3">
            {[
              { name: "API Server", status: "Operational", color: "text-success" },
              { name: "Database", status: "Operational", color: "text-success" },
              { name: "Cache", status: "Operational", color: "text-success" },
              { name: "CDN", status: "Operational", color: "text-success" },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{item.name}</span>
                <span className={`text-xs font-medium ${item.color}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
