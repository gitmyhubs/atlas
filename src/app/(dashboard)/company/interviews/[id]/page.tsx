"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Pencil,
  MessageSquare,
  FileText,
  User,
  Mail,
  Phone,
  ExternalLink,
  Calendar,
  Clock,
  Briefcase,
  Building,
  MapPin,
  Video,
  Hash,
  BarChart3,
  TrendingUp,
  CheckCircle2,
  Layers,
  StickyNote,
  Users,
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
import { ScheduleInterviewModal, type ScheduleInterviewFormData } from "@/components/schedule-interview-modal";

const interview = {
  id: "1",
  candidate: {
    name: "Sarah Chen",
    email: "sarah.chen@email.com",
    phone: "+1 (555) 123-4567",
    initials: "SC",
    linkedIn: "linkedin.com/in/sarahchen",
    resume: "sarah-chen-resume.pdf",
    role: "Senior Frontend Developer",
    experience: "5 years",
    currentCompany: "TechCorp Inc.",
  },
  interview: {
    type: "Technical",
    mode: "Virtual",
    platform: "Zoom",
    link: "https://zoom.us/j/1234567890",
    date: "Jul 28, 2026",
    time: "10:00 AM - 11:00 AM",
    duration: "60 min",
    status: "Scheduled" as const,
    interviewer: "John Doe",
    interviewerRole: "Engineering Manager",
  },
  job: {
    title: "Senior Frontend Developer",
    department: "Engineering",
    level: "Senior",
    location: "Remote",
    team: "Platform Team",
  },
  notes: "Candidate has strong experience with React and TypeScript. Previous role involved leading a team of 4 developers. Focus technical interview on system design and component architecture. Prepare questions around state management patterns and performance optimization.",
  assessment: {
    score: 85,
    rating: "Strong",
    technicalScore: 90,
    communicationScore: 80,
    problemSolvingScore: 85,
    strengths: ["React expertise", "System design", "Team leadership"],
    improvements: ["Database knowledge", "DevOps experience"],
  },
  recentActivity: [
    { id: "a1", action: "Interview scheduled", user: "John Doe", timestamp: "2 days ago", type: "created" as const },
    { id: "a2", action: "Candidate confirmed", user: "Sarah Chen", timestamp: "1 day ago", type: "confirmed" as const },
    { id: "a3", action: "Interviewer assigned", user: "John Doe", timestamp: "1 day ago", type: "assigned" as const },
  ],
};

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Scheduled: "default",
  Completed: "secondary",
  Cancelled: "destructive",
};

const ratingVariant: Record<string, "default" | "secondary" | "outline"> = {
  Strong: "default",
  Average: "secondary",
  Weak: "outline",
};

const activityIcon = {
  created: Calendar,
  confirmed: CheckCircle2,
  assigned: User,
};

const activityColor = {
  created: "text-blue-600",
  confirmed: "text-green-600",
  assigned: "text-purple-600",
};

const activityBg = {
  created: "bg-blue-100",
  confirmed: "bg-green-100",
  assigned: "bg-purple-100",
};

export default function CompanyInterviewDetailPage() {
  const router = useRouter();
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const editInterviewData: ScheduleInterviewFormData = {
    candidate: interview.candidate.name,
    job: interview.job.title,
    interviewType: interview.interview.type,
    interviewer: interview.interview.interviewer,
    date: "2026-07-28",
    time: "10:00",
    duration: interview.interview.duration,
    notes: interview.notes,
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title={`Interview - ${interview.candidate.name}`}
        description={`${interview.job.title} · ${interview.interview.type}`}
        breadcrumb={
          <div className="mb-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/company/interviews" className="transition-colors hover:text-foreground">
              Interviews
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{interview.id}</span>
          </div>
        }
        action={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => router.push("/company/interviews")}
              aria-label="Go back"
            >
              <ArrowLeft className="size-3.5" />
            </Button>
            <Button variant="default" size="icon-sm" onClick={() => setEditDialogOpen(true)} aria-label="Edit interview">
              <Pencil className="size-3.5" />
            </Button>
            <Button variant="outline" size="icon-sm" aria-label="Submit feedback" onClick={() => router.push(`/company/interviews/${interview.id}/feedback`)}>
              <MessageSquare className="size-3.5" />
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-7">
        <div className="space-y-4 lg:col-span-5">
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
                  <Badge variant={statusVariant[interview.interview.status]} className="mt-2">
                    {interview.interview.status}
                  </Badge>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Hash className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Type</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {interview.interview.type}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <User className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Candidate</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {interview.candidate.name}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Briefcase className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Role</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {interview.job.title}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Calendar className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Scheduled</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {interview.interview.date}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Clock className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Duration</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {interview.interview.duration}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Video className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Mode</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {interview.interview.mode}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <BarChart3 className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Score</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {interview.assessment.score}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Candidate Information</CardTitle>
              <CardDescription>
                Details about the candidate being interviewed.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar size="lg">
                  <AvatarFallback>{interview.candidate.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-foreground">{interview.candidate.name}</p>
                  <p className="text-xs text-muted-foreground">{interview.candidate.role}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Mail className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium text-foreground">{interview.candidate.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-medium text-foreground">{interview.candidate.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <ExternalLink className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">LinkedIn</p>
                    <p className="text-sm font-medium text-foreground">{interview.candidate.linkedIn}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Resume</p>
                    <p className="text-sm font-medium text-foreground">{interview.candidate.resume}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Briefcase className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Experience</p>
                    <p className="text-sm font-medium text-foreground">{interview.candidate.experience}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Building className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Current Company</p>
                    <p className="text-sm font-medium text-foreground">{interview.candidate.currentCompany}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Interview Information</CardTitle>
              <CardDescription>
                Schedule and meeting details for this interview.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Calendar className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="text-sm font-medium text-foreground">{interview.interview.date}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Time</p>
                    <p className="text-sm font-medium text-foreground">{interview.interview.time}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Video className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Platform</p>
                    <p className="text-sm font-medium text-foreground">{interview.interview.platform}</p>
                  </div>
                </div>
              </div>

              <div className="hidden sm:grid sm:grid-cols-12 sm:gap-3 sm:pb-2 sm:mb-1 sm:border-b sm:border-border">
                <div className="sm:col-span-4"><p className="text-xs font-medium text-muted-foreground">Detail</p></div>
                <div className="sm:col-span-4"><p className="text-xs font-medium text-muted-foreground">Value</p></div>
                <div className="sm:col-span-4"><p className="text-xs font-medium text-muted-foreground">Notes</p></div>
              </div>
              <div className="divide-y divide-border">
                <div className="grid grid-cols-1 gap-1.5 py-3 sm:grid-cols-12 sm:items-center sm:gap-3 sm:py-2.5">
                  <p className="text-sm font-medium text-foreground sm:col-span-4">
                    <span className="text-xs text-muted-foreground sm:hidden">Detail: </span>Interview Type
                  </p>
                  <p className="text-sm text-muted-foreground sm:col-span-4">{interview.interview.type}</p>
                  <p className="text-sm text-muted-foreground sm:col-span-4">Technical assessment round</p>
                </div>
                <div className="grid grid-cols-1 gap-1.5 py-3 sm:grid-cols-12 sm:items-center sm:gap-3 sm:py-2.5">
                  <p className="text-sm font-medium text-foreground sm:col-span-4">
                    <span className="text-xs text-muted-foreground sm:hidden">Detail: </span>Meeting Mode
                  </p>
                  <p className="text-sm text-muted-foreground sm:col-span-4">{interview.interview.mode}</p>
                  <p className="text-sm text-muted-foreground sm:col-span-4">{interview.interview.platform} - {interview.interview.link}</p>
                </div>
                <div className="grid grid-cols-1 gap-1.5 py-3 sm:grid-cols-12 sm:items-center sm:gap-3 sm:py-2.5">
                  <p className="text-sm font-medium text-foreground sm:col-span-4">
                    <span className="text-xs text-muted-foreground sm:hidden">Detail: </span>Duration
                  </p>
                  <p className="text-sm text-muted-foreground sm:col-span-4">{interview.interview.duration}</p>
                  <p className="text-sm text-muted-foreground sm:col-span-4">Including 5 min buffer</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Job Information</CardTitle>
              <CardDescription>
                Position details for this interview.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Briefcase className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Job Title</p>
                    <p className="text-sm font-medium text-foreground">{interview.job.title}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Building className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Department</p>
                    <p className="text-sm font-medium text-foreground">{interview.job.department}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Layers className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Level</p>
                    <p className="text-sm font-medium text-foreground">{interview.job.level}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-medium text-foreground">{interview.job.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Team</p>
                    <p className="text-sm font-medium text-foreground">{interview.job.team}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
              <CardDescription>
                Interview notes and preparation details.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <StickyNote className="size-4 text-primary" />
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {interview.notes}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Assessment Summary</CardTitle>
              <CardDescription>
                Pre-interview assessment scores and evaluation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <BarChart3 className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Overall Score</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{interview.assessment.score}%</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-green-100">
                      <TrendingUp className="size-3.5 text-green-600" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Technical</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{interview.assessment.technicalScore}%</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-blue-100">
                      <MessageSquare className="size-3.5 text-blue-600" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Communication</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{interview.assessment.communicationScore}%</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-amber-100">
                      <CheckCircle2 className="size-3.5 text-amber-600" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Problem Solving</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{interview.assessment.problemSolvingScore}%</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border p-3">
                  <p className="text-xs font-medium text-muted-foreground mb-2">Strengths</p>
                  <div className="flex flex-wrap gap-1.5">
                    {interview.assessment.strengths.map((s) => (
                      <Badge key={s} variant="default">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div className="rounded-lg border border-border p-3">
                  <p className="text-xs font-medium text-muted-foreground mb-2">Areas for Improvement</p>
                  <div className="flex flex-wrap gap-1.5">
                    {interview.assessment.improvements.map((s) => (
                      <Badge key={s} variant="outline">{s}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Latest actions and events for this interview.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-0">
                {interview.recentActivity.map((activity, index) => {
                  const Icon = activityIcon[activity.type];
                  return (
                    <div key={activity.id} className="relative flex items-start gap-3 pb-6 last:pb-0">
                      {index < interview.recentActivity.length - 1 && (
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

        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Interview Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <Badge variant={statusVariant[interview.interview.status]} className="mt-1">
                    {interview.interview.status}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <User className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Interviewer</p>
                  <p className="text-sm font-medium text-foreground">
                    {interview.interview.interviewer}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {interview.interview.interviewerRole}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Calendar className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Scheduled Date</p>
                  <p className="text-sm font-medium text-foreground">
                    {interview.interview.date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="text-sm font-medium text-foreground">
                    {interview.interview.duration}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Assessment Score</p>
                  <p className="text-sm font-medium text-foreground">
                    {interview.assessment.score}%
                  </p>
                  <Badge variant={ratingVariant[interview.assessment.rating]} className="mt-1">
                    {interview.assessment.rating}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <ScheduleInterviewModal
        mode="edit"
        interviewData={editInterviewData}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onSchedule={() => {}}
      />
    </div>
  );
}
