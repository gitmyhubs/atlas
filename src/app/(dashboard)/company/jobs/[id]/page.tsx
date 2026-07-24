"use client";

import { useState } from "react";
import {
  MapPin,
  Calendar,
  Clock,
  Building2,
  Briefcase,
  DollarSign,
  Users,
  FileText,
  CheckCircle2,
  ListChecks,
  Copy,
  ArchiveIcon,
  Share2,
  Pencil,
  User,
  BarChart3,
} from "lucide-react";
import Link from "next/link";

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
import { PostJobModal, type JobFormData } from "@/components/post-job-modal";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const job = {
  id: "JOB-1024",
  title: "Senior Frontend Engineer",
  department: "Engineering",
  location: "San Francisco, CA (Hybrid)",
  employmentType: "Full-time",
  experienceLevel: "Senior",
  workplaceType: "Hybrid",
  openings: 2,
  salaryRange: "$150,000 – $200,000",
  deadline: "Aug 30, 2026",
  status: "Active" as const,
  description:
    "We are looking for a Senior Frontend Engineer to join our team and help build the next generation of our platform. You will work closely with designers, product managers, and backend engineers to deliver exceptional user experiences that scale across millions of users worldwide.",
  responsibilities: [
    "Design, build, and maintain highly reusable React components and libraries",
    "Collaborate with product and design teams to define and implement new features",
    "Optimize application performance for maximum speed and scalability",
    "Mentor junior engineers through code reviews and pair programming sessions",
    "Contribute to frontend architecture decisions and tooling improvements",
    "Write comprehensive unit and integration tests using modern testing frameworks",
    "Participate in agile ceremonies including sprint planning, standups, and retrospectives",
  ],
  requirements: [
    "5+ years of professional experience in frontend development",
    "Deep expertise in React, TypeScript, and modern CSS (Tailwind CSS preferred)",
    "Strong understanding of web performance optimization techniques",
    "Experience with state management libraries (Redux, Zustand, or similar)",
    "Proficiency with version control systems (Git) and CI/CD pipelines",
    "Excellent problem-solving skills and attention to detail",
    "Strong written and verbal communication skills",
  ],
  skills: [
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "GraphQL",
    "Jest / Vitest",
    "Storybook",
    "Figma",
  ],
  hiringTimeline: [
    { stage: "Application Review", duration: "5 – 7 days", status: "completed" as const },
    { stage: "Initial Screening Call", duration: "2 – 3 days", status: "completed" as const },
    { stage: "Technical Assessment", duration: "5 – 7 days", status: "in_progress" as const },
    { stage: "Team Interview", duration: "3 – 5 days", status: "pending" as const },
    { stage: "Final Round", duration: "3 – 5 days", status: "pending" as const },
    { stage: "Offer Extended", duration: "2 – 3 days", status: "pending" as const },
  ],
};

const sidebar = {
  applicants: 24,
  assessmentAssigned: "Technical Coding Challenge",
  interviewStatus: "2nd Round",
  createdBy: "Sarah Mitchell",
  createdDate: "Jun 12, 2026",
  lastUpdated: "Jul 20, 2026",
};

const statusColor: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Active: "default",
  Draft: "secondary",
  Closed: "destructive",
  Archived: "outline",
};

const timelineStatusIcon = {
  completed: CheckCircle2,
  in_progress: Clock,
  pending: Clock,
};

const timelineStatusColor = {
  completed: "text-green-600",
  in_progress: "text-amber-600",
  pending: "text-muted-foreground",
};

export default function CompanyJobDetailPage() {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [duplicateDialogOpen, setDuplicateDialogOpen] = useState(false);

  const editJobData: JobFormData = {
    jobTitle: job.title,
    jobRole: "",
    department: job.department.toLowerCase(),
    employmentType: job.employmentType.toLowerCase().replace(/\s+/g, "-"),
    experienceLevel: job.experienceLevel.toLowerCase(),
    workplaceType: job.workplaceType.toLowerCase(),
    location: job.location.replace(/\s*\(.*?\)\s*/g, "").trim(),
    numOpenings: job.openings,
    salaryRange: job.salaryRange,
    applicationDeadline: "2026-08-30",
    requiredSkills: job.skills.join("\n"),
    preferredSkills: "",
    jobDescription: job.description,
    responsibilities: job.responsibilities.join("\n"),
    requirements: job.requirements.join("\n"),
    allowRemote: true,
    aiAssessment: false,
    codingAssessment: false,
  };

  const duplicateJobData: JobFormData = {
    jobTitle: `${job.title} (Copy)`,
    jobRole: "",
    department: job.department.toLowerCase(),
    employmentType: job.employmentType.toLowerCase().replace(/\s+/g, "-"),
    experienceLevel: job.experienceLevel.toLowerCase(),
    workplaceType: job.workplaceType.toLowerCase(),
    location: job.location.replace(/\s*\(.*?\)\s*/g, "").trim(),
    numOpenings: job.openings,
    salaryRange: job.salaryRange,
    applicationDeadline: "2026-08-30",
    requiredSkills: job.skills.join("\n"),
    preferredSkills: "",
    jobDescription: job.description,
    responsibilities: job.responsibilities.join("\n"),
    requirements: job.requirements.join("\n"),
    allowRemote: true,
    aiAssessment: false,
    codingAssessment: false,
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title={job.title}
        description={`${job.department} · ${job.location}`}
        breadcrumb={
          <div className="mb-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/company/jobs" className="transition-colors hover:text-foreground">
              Jobs
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{job.id}</span>
          </div>
        }
        action={
          <div className="flex items-center gap-2">
            <Button variant="default" size="sm" onClick={() => setEditDialogOpen(true)}>
              <Pencil className="mr-1 size-3.5" />
              <span className="hidden sm:inline">Edit</span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="outline" size="sm" aria-label="More actions" />
                }
              >
                <span className="hidden sm:inline">Actions</span>
                <span className="sm:hidden">
                  <span className="sr-only">More actions</span>
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setDuplicateDialogOpen(true)}>
                  <Copy className="size-4" />
                  Duplicate Job
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ArchiveIcon className="size-4" />
                  Archive
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Share2 className="size-4" />
                  Share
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
          {/* Job Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Job Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Briefcase className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Status</p>
                  </div>
                  <Badge
                    variant={statusColor[job.status]}
                    className="mt-2"
                  >
                    {job.status}
                  </Badge>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Building2 className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Department</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {job.department}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <MapPin className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Location</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {job.location}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Users className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Openings</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {job.openings} positions
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Briefcase className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Type</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {job.employmentType}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <BarChart3 className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Level</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {job.experienceLevel}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <DollarSign className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Salary</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {job.salaryRange}
                  </p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <Calendar className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Deadline</p>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {job.deadline}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {job.description}
              </p>
            </CardContent>
          </Card>

          {/* Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle>Responsibilities</CardTitle>
              <CardDescription>
                Key duties and expectations for this role.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <ListChecks className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
              <CardDescription>
                Minimum qualifications for candidates.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {job.requirements.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Required Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
              <CardDescription>
                Technologies and tools required for this role.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="px-2.5 py-1 text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Hiring Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Hiring Timeline</CardTitle>
              <CardDescription>
                Estimated timeline for each stage of the hiring process.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {job.hiringTimeline.map((stage, index) => {
                  const Icon = timelineStatusIcon[stage.status];
                  return (
                    <div
                      key={stage.stage}
                      className="relative flex items-start gap-3 pb-6 last:pb-0"
                    >
                      {index < job.hiringTimeline.length - 1 && (
                        <div className="absolute left-2.75 top-5 h-full w-px bg-border" />
                      )}
                      <div className={`flex size-6 shrink-0 items-center justify-center rounded-full ${stage.status === "completed" ? "bg-green-100" : stage.status === "in_progress" ? "bg-amber-100" : "bg-muted"}`}>
                        <Icon className={`size-3 ${timelineStatusColor[stage.status]}`} />
                      </div>
                      <div className="min-w-0 flex-1 pt-0.5">
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                          <p className={`text-sm font-medium ${stage.status === "pending" ? "text-muted-foreground" : "text-foreground"}`}>
                            {stage.stage}
                          </p>
                          <span className="text-xs text-muted-foreground">
                            {stage.duration}
                          </span>
                        </div>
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
              <CardTitle>Job Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Applicants</p>
                  <p className="text-sm font-medium text-foreground">
                    {sidebar.applicants} total
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Assessment Assigned</p>
                  <p className="text-sm font-medium text-foreground">
                    {sidebar.assessmentAssigned}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Interview Status</p>
                  <p className="text-sm font-medium text-foreground">
                    {sidebar.interviewStatus}
                  </p>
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
            </CardContent>
          </Card>
        </div>
      </div>

      <PostJobModal
        mode="edit"
        job={editJobData}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
      />

      <PostJobModal
        mode="create"
        job={duplicateJobData}
        open={duplicateDialogOpen}
        onOpenChange={setDuplicateDialogOpen}
      />
    </div>
  );
}
