"use client";

import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnalyticsCard } from "@/components/dashboard/widgets/analytics-card";
import {
  TrendingUp,
  Calendar,
  FileText,
  Target,
  Zap,
  Award,
  Clock,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const interviewPerformance = [
  { month: "Jan", score: 72, interviews: 3 },
  { month: "Feb", score: 78, interviews: 4 },
  { month: "Mar", score: 85, interviews: 5 },
  { month: "Apr", score: 82, interviews: 3 },
  { month: "May", score: 90, interviews: 6 },
  { month: "Jun", score: 88, interviews: 4 },
];

const assessmentScores = [
  { name: "JavaScript", score: 92, maxScore: 100 },
  { name: "React", score: 88, maxScore: 100 },
  { name: "TypeScript", score: 85, maxScore: 100 },
  { name: "Node.js", score: 78, maxScore: 100 },
  { name: "System Design", score: 75, maxScore: 100 },
  { name: "SQL", score: 82, maxScore: 100 },
];

const skillProgress = [
  { skill: "Frontend", current: 90, previous: 75 },
  { skill: "Backend", current: 78, previous: 65 },
  { skill: "DevOps", current: 60, previous: 45 },
  { skill: "Database", current: 82, previous: 70 },
  { skill: "API Design", current: 85, previous: 72 },
  { skill: "Testing", current: 70, previous: 55 },
];

const weeklyActivity = [
  { day: "Mon", hours: 3.5, tasks: 5 },
  { day: "Tue", hours: 4.2, tasks: 7 },
  { day: "Wed", hours: 2.8, tasks: 4 },
  { day: "Thu", hours: 5.1, tasks: 8 },
  { day: "Fri", hours: 3.9, tasks: 6 },
  { day: "Sat", hours: 1.5, tasks: 2 },
  { day: "Sun", hours: 0.8, tasks: 1 },
];

const applicationStats = [
  { month: "Jan", applied: 8, responded: 5, interviewed: 2 },
  { month: "Feb", applied: 12, responded: 7, interviewed: 3 },
  { month: "Mar", applied: 10, responded: 6, interviewed: 4 },
  { month: "Apr", applied: 15, responded: 9, interviewed: 5 },
  { month: "May", applied: 18, responded: 11, interviewed: 6 },
  { month: "Jun", applied: 14, responded: 8, interviewed: 4 },
];

const interviewBreakdown = [
  { name: "Technical", value: 45, color: "hsl(var(--chart-1))" },
  { name: "Behavioral", value: 30, color: "hsl(var(--chart-2))" },
  { name: "System Design", value: 15, color: "hsl(var(--chart-3))" },
  { name: "Cultural Fit", value: 10, color: "hsl(var(--chart-4))" },
];

const radarData = [
  { subject: "JavaScript", A: 92 },
  { subject: "React", A: 88 },
  { subject: "TypeScript", A: 85 },
  { subject: "Node.js", A: 78 },
  { subject: "System Design", A: 75 },
  { subject: "SQL", A: 82 },
];

const stats = [
  {
    title: "Total Interviews",
    value: "25",
    change: 20,
    changeLabel: "vs last period",
    icon: Calendar,
  },
  {
    title: "Avg Score",
    value: "84%",
    change: 8,
    changeLabel: "vs last period",
    icon: Target,
  },
  {
    title: "Applications Sent",
    value: "77",
    change: 15,
    changeLabel: "vs last period",
    icon: FileText,
  },
  {
    title: "Response Rate",
    value: "58%",
    change: -3,
    changeLabel: "vs last period",
    icon: Zap,
  },
];

export default function CandidateAnalyticsPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="Analytics"
        description="Track your performance, skills, and application progress."
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Interview Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-55 sm:h-70 md:h-75">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={interviewPerformance}>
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
                    dataKey="score"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Assessment Scores
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-55 sm:h-70 md:h-75">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={assessmentScores} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    className="text-xs"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    className="text-xs"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="score" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Skill Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 sm:space-y-4">
              {skillProgress.map((skill) => (
                <div key={skill.skill} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      {skill.skill}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {skill.current}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{ width: `${skill.current}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-3 w-3 text-success" />
                    <span className="text-xs text-success">
                      +{skill.current - skill.previous}%
                    </span>
                    <span className="text-xs text-muted-foreground">
                      from {skill.previous}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Skill Radar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-55 sm:h-70 md:h-75">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid className="stroke-muted" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <Radar
                    name="Score"
                    dataKey="A"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Weekly Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-55 sm:h-70 md:h-75">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="day"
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
                  <Bar dataKey="hours" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Interview Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-55 sm:h-70 md:h-75">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={interviewBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius="30%"
                    outerRadius="80%"
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {interviewBreakdown.map((entry, index) => (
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
              {interviewBreakdown.map((item) => (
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

      <Card>
        <CardHeader>
            <CardTitle className="text-sm font-medium">
              Application Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-62.5 sm:h-75 md:h-87.5">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={applicationStats}>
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
                <Line
                  type="monotone"
                  dataKey="applied"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-1))" }}
                />
                <Line
                  type="monotone"
                  dataKey="responded"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-2))" }}
                />
                <Line
                  type="monotone"
                  dataKey="interviewed"
                  stroke="hsl(var(--chart-3))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-3))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-3 sm:mt-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[hsl(var(--chart-1))]" />
              <span className="text-xs text-muted-foreground">Applied</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[hsl(var(--chart-2))]" />
              <span className="text-xs text-muted-foreground">Responded</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[hsl(var(--chart-3))]" />
              <span className="text-xs text-muted-foreground">Interviewed</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
        <AnalyticsCard
          title="Total Interview Hours"
          value="42h"
          change={12}
          icon={Clock}
        />
        <AnalyticsCard
          title="Mock Interviews"
          value="18"
          change={25}
          icon={Zap}
        />
        <AnalyticsCard
          title="Certifications"
          value="4"
          change={33}
          icon={Award}
        />
        <AnalyticsCard
          title="Profile Views"
          value="1,247"
          change={18}
          icon={TrendingUp}
        />
      </div>
    </div>
  );
}
