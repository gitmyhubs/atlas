"use client";

import { useState } from "react";
import {
  FileText,
  Clock,
  Users,
  TrendingUp,
  BarChart3,
  Pencil,
  UserPlus,
  ArchiveIcon,
  BookOpen,
  CheckCircle2,
  Calendar,
  User,
  HelpCircle,
  ClipboardList,
  Timer,
  Percent,
  Briefcase,
  MoreVertical,
} from "lucide-react";
import Link from "next/link";

import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AssignCandidatesModal } from "@/components/assign-candidates-modal";
import { CreateAssessmentModal, type AssessmentFormData } from "@/components/create-assessment-modal";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const assessment = {
  id: "1",
  title: "Frontend Fundamentals",
  role: "Senior Frontend",
  technology: "React",
  difficulty: "Medium" as const,
  duration: "60 min",
  passingScore: 70,
  assessmentType: "Technical",
  totalCandidates: 12,
  avgScore: 85,
  status: "Active" as const,
  created: "1 week ago",
  description:
    "A comprehensive assessment designed to evaluate candidates' proficiency in core frontend development concepts including React, CSS, and modern JavaScript. This assessment covers component architecture, state management, performance optimization, and responsive design principles.",
  instructions:
    "This assessment consists of multiple-choice questions, coding challenges, and a short system design problem. You have 60 minutes to complete all sections. Ensure you have a stable internet connection and a quiet environment before starting. Read each question carefully and manage your time wisely. You can flag questions for review and navigate back to them before submitting.",
  questions: [
    { id: "q1", type: "Multiple Choice", question: "React Component Lifecycle", count: 10 },
    { id: "q2", type: "Coding Challenge", question: "Build a Todo Component", count: 2 },
    { id: "q3", type: "Multiple Choice", question: "CSS Layout & Positioning", count: 8 },
    { id: "q4", type: "Short Answer", question: "Performance Optimization", count: 3 },
  ],
  assignedCandidates: [
    { id: "c1", name: "Alice Johnson", email: "alice.johnson@email.com", initials: "AJ", status: "Completed", score: 92, completedDate: "Jul 18, 2026" },
    { id: "c2", name: "Bob Smith", email: "bob.smith@email.com", initials: "BS", status: "Completed", score: 78, completedDate: "Jul 19, 2026" },
    { id: "c3", name: "Carol Davis", email: "carol.davis@email.com", initials: "CD", status: "Completed", score: 95, completedDate: "Jul 17, 2026" },
    { id: "c4", name: "David Lee", email: "david.lee@email.com", initials: "DL", status: "Completed", score: 88, completedDate: "Jul 20, 2026" },
    { id: "c5", name: "Emma Wilson", email: "emma.wilson@email.com", initials: "EW", status: "Completed", score: 62, completedDate: "Jul 18, 2026" },
    { id: "c6", name: "Frank Brown", email: "frank.brown@email.com", initials: "FB", status: "In Progress", score: null, completedDate: null },
    { id: "c7", name: "Grace Taylor", email: "grace.taylor@email.com", initials: "GT", status: "In Progress", score: null, completedDate: null },
    { id: "c8", name: "Henry Martinez", email: "henry.martinez@email.com", initials: "HM", status: "Not Started", score: null, completedDate: null },
    { id: "c9", name: "Ivy Chen", email: "ivy.chen@email.com", initials: "IC", status: "Not Started", score: null, completedDate: null },
    { id: "c10", name: "Jack Anderson", email: "jack.anderson@email.com", initials: "JA", status: "Completed", score: 98, completedDate: "Jul 16, 2026" },
  ],
  stats: {
    totalAssigned: 12,
    completedCount: 8,
    inProgressCount: 2,
    notStartedCount: 2,
    averageScore: 85,
    highestScore: 98,
    lowestScore: 62,
    averageTime: "52 min",
    passRate: 75,
    medianScore: 86,
  },
  recentActivity: [
    { id: "a1", action: "Assessment created", user: "Sarah Mitchell", timestamp: "1 week ago", type: "created" as const },
    { id: "a2", action: "Assessment published", user: "Sarah Mitchell", timestamp: "1 week ago", type: "published" as const },
    { id: "a3", action: "Candidates assigned", user: "Sarah Mitchell", timestamp: "6 days ago", type: "assigned" as const },
    { id: "a4", action: "Alice Johnson completed assessment", user: "Alice Johnson", timestamp: "5 days ago", type: "completed" as const },
    { id: "a5", action: "Bob Smith completed assessment", user: "Bob Smith", timestamp: "4 days ago", type: "completed" as const },
    { id: "a6", action: "Results reviewed", user: "Sarah Mitchell", timestamp: "3 days ago", type: "reviewed" as const },
    { id: "a7", action: "Carol Davis completed assessment", user: "Carol Davis", timestamp: "3 days ago", type: "completed" as const },
  ],
};

const sidebar = {
  createdBy: "Sarah Mitchell",
  createdDate: "Jul 16, 2026",
  lastUpdated: "Jul 20, 2026",
  totalAttempts: 8,
  totalPassed: 6,
  totalFailed: 2,
};

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Active: "default",
  Draft: "secondary",
  Archived: "outline",
};

const difficultyVariant: Record<string, "default" | "secondary" | "outline"> = {
  Easy: "secondary",
  Medium: "outline",
  Hard: "default",
};

const candidateStatusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Completed: "default",
  "In Progress": "outline",
  "Not Started": "secondary",
};

const activityIcon = {
  created: FileText,
  published: TrendingUp,
  assigned: UserPlus,
  completed: CheckCircle2,
  reviewed: BarChart3,
};

const activityColor = {
  created: "text-blue-600",
  published: "text-green-600",
  assigned: "text-purple-600",
  completed: "text-primary",
  reviewed: "text-amber-600",
};

const activityBg = {
  created: "bg-blue-100",
  published: "bg-green-100",
  assigned: "bg-purple-100",
  completed: "bg-primary/10",
  reviewed: "bg-amber-100",
};

export default function CompanyAssessmentDetailPage() {
  const router = useRouter();
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [archiveDialogOpen, setArchiveDialogOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);

  const editAssessmentData: AssessmentFormData = {
    assessmentName: assessment.title,
    jobRole: assessment.role.toLowerCase().replace(/\s+/g, "-"),
    technology: assessment.technology,
    difficulty: assessment.difficulty.toLowerCase(),
    duration: assessment.duration,
    passingScore: String(assessment.passingScore),
    assessmentType: assessment.assessmentType,
    instructions: assessment.instructions,
    status: assessment.status,
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title={assessment.title}
        description={`${assessment.role} · ${assessment.technology}`}
        breadcrumb={
          <div className="mb-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/company/assessments" className="transition-colors hover:text-foreground">
              Assessments
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{assessment.id}</span>
          </div>
        }
        action={
          <div className="flex items-center gap-2">
            <Button variant="default" size="icon-sm" onClick={() => setEditDialogOpen(true)} aria-label="Edit assessment">
              <Pencil className="size-3.5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="outline" size="icon-sm" aria-label="More actions" />
                }
              >
                <MoreVertical className="size-4" />
                <span className="sr-only">More actions</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setAssignModalOpen(true)}>
                  <UserPlus className="size-4" />
                  Assign Candidates
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push(`/company/assessments/${assessment.id}/results`)}>
                  <BarChart3 className="size-4" />
                  View Results
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setArchiveDialogOpen(true)}>
                  <ArchiveIcon className="size-4" />
                  Archive
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        }
      />

      {/* Two-column layout */}
      <div className="grid gap-4 lg:grid-cols-7">
        {/* Main content - 5 cols */}
        <div className="space-y-4 lg:col-span-5">
          {/* Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <FileText className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Status</p>
                  </div>
                  <Badge
                    variant={statusVariant[assessment.status]}
                    className="mt-2"
                  >
                    {assessment.status}
                  </Badge>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Briefcase className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Role</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {assessment.role}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <TrendingUp className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Technology</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {assessment.technology}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <BarChart3 className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Difficulty</p>
                  </div>
                  <Badge variant={difficultyVariant[assessment.difficulty]} className="mt-2">
                    {assessment.difficulty}
                  </Badge>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Clock className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Duration</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {assessment.duration}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Percent className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Passing Score</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {assessment.passingScore}%
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <BookOpen className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Type</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {assessment.assessmentType}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Users className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Assigned</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {assessment.totalCandidates} candidates
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Instructions</CardTitle>
              <CardDescription>
                Instructions shown to candidates before starting the assessment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {assessment.instructions}
              </p>
            </CardContent>
          </Card>

          {/* Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>Configuration</CardTitle>
              <CardDescription>
                Assessment settings and question breakdown.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Timer className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="text-sm font-medium text-foreground">{assessment.duration}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Percent className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Passing Score</p>
                    <p className="text-sm font-medium text-foreground">{assessment.passingScore}%</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <ClipboardList className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Total Questions</p>
                    <p className="text-sm font-medium text-foreground">
                      {assessment.questions.reduce((sum, q) => sum + q.count, 0)} items
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden sm:grid sm:grid-cols-12 sm:gap-3 sm:pb-2 sm:mb-1 sm:border-b sm:border-border">
                <div className="sm:col-span-4"><p className="text-xs font-medium text-muted-foreground">Section</p></div>
                <div className="sm:col-span-4"><p className="text-xs font-medium text-muted-foreground">Type</p></div>
                <div className="sm:col-span-4"><p className="text-xs font-medium text-muted-foreground">Questions</p></div>
              </div>
              <div className="divide-y divide-border">
                {assessment.questions.map((q) => (
                  <div key={q.id} className="grid grid-cols-1 gap-1.5 py-3 sm:grid-cols-12 sm:items-center sm:gap-3 sm:py-2.5">
                    <p className="text-sm font-medium text-foreground sm:col-span-4">{q.question}</p>
                    <p className="text-sm text-muted-foreground sm:col-span-4">
                      <span className="text-xs text-muted-foreground sm:hidden">Type: </span>{q.type}
                    </p>
                    <p className="text-sm text-foreground sm:col-span-4">
                      <span className="text-xs text-muted-foreground sm:hidden">Questions: </span>{q.count}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Assigned Candidates */}
          <Card>
            <CardHeader>
              <CardTitle>Assigned Candidates</CardTitle>
              <CardDescription>
                Candidates assigned to this assessment and their progress.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="hidden sm:grid sm:grid-cols-12 sm:gap-3 sm:pb-2 sm:mb-1 sm:border-b sm:border-border">
                <div className="sm:col-span-3"><p className="text-xs font-medium text-muted-foreground">Candidate</p></div>
                <div className="sm:col-span-3"><p className="text-xs font-medium text-muted-foreground">Email</p></div>
                <div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">Status</p></div>
                <div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">Score</p></div>
                <div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">Completed</p></div>
              </div>
              <div className="divide-y divide-border">
                {assessment.assignedCandidates.map((c) => (
                  <div key={c.id} className="grid grid-cols-1 gap-1.5 py-3 sm:grid-cols-12 sm:items-center sm:gap-3 sm:py-2.5">
                    <div className="flex items-center gap-2 sm:col-span-3">
                      <Avatar size="sm">
                        <AvatarFallback>{c.initials}</AvatarFallback>
                      </Avatar>
                      <p className="text-sm font-medium text-foreground">{c.name}</p>
                    </div>
                    <p className="text-sm text-muted-foreground sm:col-span-3">
                      <span className="text-xs text-muted-foreground sm:hidden">Email: </span>{c.email}
                    </p>
                    <div className="sm:col-span-2">
                      <Badge variant={candidateStatusVariant[c.status]} className="text-xs">{c.status}</Badge>
                    </div>
                    <p className="text-sm font-semibold text-foreground sm:col-span-2">
                      <span className="text-xs text-muted-foreground sm:hidden">Score: </span>
                      {c.score !== null ? `${c.score}%` : "\u2014"}
                    </p>
                    <p className="text-sm text-muted-foreground sm:col-span-2">
                      <span className="text-xs text-muted-foreground sm:hidden">Completed: </span>
                      {c.completedDate ?? "\u2014"}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Assessment Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Assessment Statistics</CardTitle>
              <CardDescription>
                Performance metrics and completion data.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Users className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Assigned</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{assessment.stats.totalAssigned}</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-green-100">
                      <CheckCircle2 className="size-3.5 text-green-600" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Completed</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{assessment.stats.completedCount}</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-amber-100">
                      <Clock className="size-3.5 text-amber-600" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">In Progress</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{assessment.stats.inProgressCount}</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted">
                      <HelpCircle className="size-3.5 text-muted-foreground" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Not Started</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{assessment.stats.notStartedCount}</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <TrendingUp className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Avg Score</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{assessment.stats.averageScore}%</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-green-100">
                      <TrendingUp className="size-3.5 text-green-600" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Highest</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{assessment.stats.highestScore}%</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-red-100">
                      <TrendingUp className="size-3.5 text-red-600" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Lowest</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{assessment.stats.lowestScore}%</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <BarChart3 className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Pass Rate</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{assessment.stats.passRate}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Latest actions and events for this assessment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-0">
                {assessment.recentActivity.map((activity, index) => {
                  const Icon = activityIcon[activity.type];
                  return (
                    <div key={activity.id} className="relative flex items-start gap-3 pb-6 last:pb-0">
                      {index < assessment.recentActivity.length - 1 && (
                        <div className="absolute left-2.75 top-5 h-full w-px bg-border" />
                      )}
                      <div className={`flex size-6 shrink-0 items-center justify-center rounded-full ${activityBg[activity.type]}`}>
                        <Icon className={`size-3 ${activityColor[activity.type]}`} />
                      </div>
                      <div className="min-w-0 flex-1 pt-0.5">
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                          <p className="text-sm font-medium text-foreground">
                            {activity.action}
                          </p>
                          <span className="text-xs text-muted-foreground">
                            {activity.timestamp}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          by {activity.user}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - 2 cols */}
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Assessment Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <Badge variant={statusVariant[assessment.status]} className="mt-1">
                    {assessment.status}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <User className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Created By</p>
                  <p className="text-sm font-medium text-foreground">
                    {sidebar.createdBy}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Calendar className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Created Date</p>
                  <p className="text-sm font-medium text-foreground">
                    {sidebar.createdDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Last Updated</p>
                  <p className="text-sm font-medium text-foreground">
                    {sidebar.lastUpdated}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <CheckCircle2 className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Attempts</p>
                  <p className="text-sm font-medium text-foreground">
                    {sidebar.totalAttempts}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-green-100">
                  <CheckCircle2 className="size-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Passed</p>
                  <p className="text-sm font-medium text-foreground">
                    {sidebar.totalPassed}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-red-100">
                  <CheckCircle2 className="size-4 text-red-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Failed</p>
                  <p className="text-sm font-medium text-foreground">
                    {sidebar.totalFailed}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <CreateAssessmentModal
        mode="edit"
        assessment={editAssessmentData}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
      />

      <ConfirmationDialog
        open={archiveDialogOpen}
        onOpenChange={setArchiveDialogOpen}
        title="Archive Assessment"
        description={`Are you sure you want to archive "${assessment.title}"? Archived assessments can be restored later.`}
        confirmLabel="Archive"
        variant="destructive"
        onConfirm={() => setArchiveDialogOpen(false)}
      />

      <AssignCandidatesModal
        open={assignModalOpen}
        onOpenChange={setAssignModalOpen}
        assessmentName={assessment.title}
        onAssign={() => {}}
      />
    </div>
  );
}
