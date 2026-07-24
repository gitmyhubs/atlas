"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Calendar,
  Video,
  Clock,
  CheckCircle2,
  XCircle,
  History,
  User,
  Link2,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

type InterviewStatus = "Scheduled" | "In Progress" | "Completed" | "Cancelled" | "No-Show";

interface Interview {
  id: string;
  title: string;
  company: string;
  role: string;
  type: string;
  interviewer: string;
  interviewerRole: string;
  date: string;
  time: string;
  duration: string;
  meetingLink: string;
  status: InterviewStatus;
  notes?: string;
}

const upcomingInterviews: Interview[] = [
  {
    id: "1",
    title: "Technical Interview",
    company: "TechCorp Inc",
    role: "Senior Frontend Developer",
    type: "Technical",
    interviewer: "John Doe",
    interviewerRole: "Engineering Lead",
    date: "Jul 10, 2026",
    time: "10:00 AM",
    duration: "60 min",
    meetingLink: "https://meet.google.com/abc-defg-hij",
    status: "Scheduled",
  },
  {
    id: "2",
    title: "System Design Interview",
    company: "StartupXYZ",
    role: "Full Stack Developer",
    type: "System Design",
    interviewer: "Sarah Mitchell",
    interviewerRole: "CTO",
    date: "Jul 11, 2026",
    time: "2:00 PM",
    duration: "45 min",
    meetingLink: "https://zoom.us/j/1234567890",
    status: "Scheduled",
  },
  {
    id: "3",
    title: "Culture Fit Interview",
    company: "CompanyInc",
    role: "Backend Developer",
    type: "Culture Fit",
    interviewer: "Emily Chen",
    interviewerRole: "HR Director",
    date: "Jul 14, 2026",
    time: "11:00 AM",
    duration: "30 min",
    meetingLink: "https://teams.microsoft.com/l/meetup-join/xyz",
    status: "Scheduled",
  },
  {
    id: "4",
    title: "Coding Challenge Review",
    company: "CloudBase",
    role: "Platform Engineer",
    type: "Technical",
    interviewer: "Alex Kim",
    interviewerRole: "Senior Engineer",
    date: "Jul 15, 2026",
    time: "3:30 PM",
    duration: "45 min",
    meetingLink: "https://meet.google.com/xyz-uvwx-yz",
    status: "Scheduled",
  },
];

const pastInterviews: Interview[] = [
  {
    id: "5",
    title: "Technical Screening",
    company: "BigEnterprise",
    role: "DevOps Engineer",
    type: "Technical",
    interviewer: "Michael Brown",
    interviewerRole: "Tech Lead",
    date: "Jul 2, 2026",
    time: "3:00 PM",
    duration: "45 min",
    meetingLink: "https://zoom.us/j/9876543210",
    status: "Completed",
    notes: "Strong performance in system design questions. Moving to final round.",
  },
  {
    id: "6",
    title: "Code Review Session",
    company: "TechCorp Inc",
    role: "Frontend Developer",
    type: "Technical",
    interviewer: "John Doe",
    interviewerRole: "Engineering Lead",
    date: "Jun 28, 2026",
    time: "9:00 AM",
    duration: "60 min",
    meetingLink: "https://meet.google.com/def-ghij-klm",
    status: "Completed",
    notes: "Excellent code quality and communication skills demonstrated.",
  },
  {
    id: "7",
    title: "Phone Screen",
    company: "WebCo",
    role: "React Developer",
    type: "HR Screen",
    interviewer: "Lisa Park",
    interviewerRole: "Recruiter",
    date: "Jun 25, 2026",
    time: "1:00 PM",
    duration: "30 min",
    meetingLink: "https://zoom.us/j/5551239876",
    status: "Completed",
    notes: "Good cultural fit. Experience aligns well with the role requirements.",
  },
  {
    id: "8",
    title: "Portfolio Review",
    company: "DesignLab",
    role: "UI Engineer",
    type: "Portfolio",
    interviewer: "David Kim",
    interviewerRole: "Design Lead",
    date: "Jun 20, 2026",
    time: "9:00 AM",
    duration: "45 min",
    meetingLink: "https://teams.microsoft.com/l/meetup-join/abc",
    status: "Cancelled",
  },
  {
    id: "9",
    title: "Technical Interview",
    company: "MegaCorp",
    role: "Software Engineer",
    type: "Technical",
    interviewer: "Anna Lopez",
    interviewerRole: "Senior Developer",
    date: "Jun 15, 2026",
    time: "4:00 PM",
    duration: "60 min",
    meetingLink: "https://zoom.us/j/1112223333",
    status: "No-Show",
  },
];

const interviewHistory: Interview[] = [
  {
    id: "10",
    title: "Final Round Interview",
    company: "ScaleUp",
    role: "Frontend Architect",
    type: "Panel",
    interviewer: "Kevin Tran",
    interviewerRole: "VP of Engineering",
    date: "Jun 10, 2026",
    time: "10:00 AM",
    duration: "90 min",
    meetingLink: "https://zoom.us/j/4445556666",
    status: "Completed",
    notes: "Offer extended. Position accepted.",
  },
  {
    id: "11",
    title: "Behavioral Interview",
    company: "ScriptCo",
    role: "JavaScript Developer",
    type: "Behavioral",
    interviewer: "Maria Santos",
    interviewerRole: "Engineering Manager",
    date: "Jun 5, 2026",
    time: "2:00 PM",
    duration: "45 min",
    meetingLink: "https://meet.google.com/jkl-mnop-qrs",
    status: "Completed",
    notes: "Did not advance. Team decided to go with a candidate with more backend experience.",
  },
  {
    id: "12",
    title: "Technical Assessment",
    company: "MobileFirst",
    role: "App Developer",
    type: "Technical",
    interviewer: "Rachel Green",
    interviewerRole: "Lead Developer",
    date: "May 28, 2026",
    time: "11:00 AM",
    duration: "60 min",
    meetingLink: "https://zoom.us/j/7778889999",
    status: "Completed",
    notes: "Passed technical assessment. Invited to on-site interview.",
  },
];

const statusColors: Record<string, string> = {
  Scheduled: "bg-primary/10 text-primary",
  "In Progress": "bg-warning/10 text-warning",
  Completed: "bg-success/10 text-success",
  Cancelled: "bg-muted text-muted-foreground",
  "No-Show": "bg-error/10 text-error",
};

const statusIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Scheduled: Clock,
  "In Progress": Video,
  Completed: CheckCircle2,
  Cancelled: XCircle,
  "No-Show": XCircle,
};

const typeBadgeColors: Record<string, string> = {
  Technical: "bg-primary/10 text-primary",
  "System Design": "bg-violet/10 text-violet",
  "Culture Fit": "bg-success/10 text-success",
  "HR Screen": "bg-warning/10 text-warning",
  Portfolio: "bg-cyan-brand/10 text-cyan-brand",
  Behavioral: "bg-highlight-pink/10 text-highlight-pink",
  Panel: "bg-muted text-muted-foreground",
};

type Tab = "upcoming" | "past" | "history";

export default function CandidateInterviewsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("upcoming");

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "upcoming", label: "Upcoming", count: upcomingInterviews.length },
    { id: "past", label: "Past", count: pastInterviews.length },
    { id: "history", label: "History", count: interviewHistory.length },
  ];

  const activeInterviews =
    activeTab === "upcoming"
      ? upcomingInterviews
      : activeTab === "past"
        ? pastInterviews
        : interviewHistory;

  const totalUpcoming = upcomingInterviews.length;
  const totalCompleted = [...pastInterviews, ...interviewHistory].filter(
    (i) => i.status === "Completed"
  ).length;
  const totalCancelled = [...pastInterviews, ...interviewHistory].filter(
    (i) => i.status === "Cancelled" || i.status === "No-Show"
  ).length;

  return (
    <div className="space-y-4 overflow-x-hidden sm:space-y-6">
      <PageHeader
        title="Interviews"
        description="View and manage your upcoming and past interviews."
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
        <StatCard
          title="Upcoming"
          value={totalUpcoming}
          icon={Calendar}
        />
        <StatCard
          title="Completed"
          value={totalCompleted}
          icon={CheckCircle2}
        />
        <StatCard
          title="Cancelled"
          value={totalCancelled}
          icon={XCircle}
        />
        <StatCard
          title="Total"
          value={totalUpcoming + pastInterviews.length + interviewHistory.length}
          icon={History}
        />
      </div>

      <div className="overflow-x-auto no-scrollbar -mx-3 sm:mx-0 sm:px-0 px-3">
        <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/50 p-1 w-fit min-w-max sm:min-w-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors min-h-11 sm:min-h-9 sm:py-1.5",
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground active:bg-muted"
              )}
            >
              {tab.label}
              <span
                className={cn(
                  "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-medium",
                  activeTab === tab.id
                    ? "bg-primary/10 text-primary"
                    : "bg-muted-foreground/10 text-muted-foreground"
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeTab === "history" && (
        <SectionHeader
          title="Interview History"
          description="A complete record of all your past interviews."
        />
      )}

      {activeInterviews.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title={
            activeTab === "upcoming"
              ? "No upcoming interviews"
              : activeTab === "past"
                ? "No past interviews"
                : "No interview history"
          }
          description={
            activeTab === "upcoming"
              ? "You don't have any interviews scheduled yet. They will appear here once scheduled."
              : activeTab === "past"
                ? "Your recent interviews will appear here."
                : "Your complete interview history will appear here."
          }
        />
      ) : (
        <>
          {/* Mobile Card View */}
          <div className="space-y-3 md:hidden">
            {activeInterviews.map((interview) => {
              const StatusIcon = statusIcons[interview.status];
              return (
                <div
                  key={interview.id}
                  className="rounded-lg border border-border bg-card p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-foreground leading-snug">
                        {interview.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                        {interview.company} &middot; {interview.role}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
                        statusColors[interview.status]
                      )}
                    >
                      <StatusIcon className="h-3 w-3" />
                      {interview.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
                        typeBadgeColors[interview.type] ||
                          "bg-muted text-muted-foreground"
                      )}
                    >
                      {interview.type}
                    </span>
                    <span>{interview.date}</span>
                    <span className="text-border">|</span>
                    <span>{interview.time}</span>
                    <span className="text-border">|</span>
                    <span>{interview.duration}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-border/50">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <User className="h-3.5 w-3.5" />
                      <span>{interview.interviewer}</span>
                    </div>
                    {interview.status === "Scheduled" ? (
                      <Button size="default" className="gap-1.5 min-h-11 px-4 text-sm">
                        <Video className="h-4 w-4" />
                        Join
                      </Button>
                    ) : (
                      <Button variant="ghost" size="default" className="gap-1 min-h-11 px-3 text-sm">
                        View
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Table View */}
          <div className="hidden overflow-x-auto rounded-lg border border-border bg-card md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Interview</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Interviewer</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead className="hidden lg:table-cell">Meeting Link</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeInterviews.map((interview) => {
                  const StatusIcon = statusIcons[interview.status];
                  return (
                    <TableRow key={interview.id}>
                      <TableCell>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {interview.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {interview.company} &middot; {interview.role}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
                            typeBadgeColors[interview.type] ||
                              "bg-muted text-muted-foreground"
                          )}
                        >
                          {interview.type}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                            {interview.interviewer
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {interview.interviewer}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {interview.interviewerRole}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm text-foreground">
                            {interview.date}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {interview.time} &middot; {interview.duration}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        {interview.status === "Scheduled" ? (
                          <a
                            href={interview.meetingLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                          >
                            <Link2 className="h-3.5 w-3.5" />
                            Join
                          </a>
                        ) : (
                          <span className="text-sm text-muted-foreground">
                            &mdash;
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                            statusColors[interview.status]
                          )}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {interview.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        {interview.status === "Scheduled" ? (
                          <Button size="sm" className="gap-1.5 min-h-9">
                            <Video className="h-3.5 w-3.5" />
                            Join Interview
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm" className="gap-1 min-h-9">
                            View
                            <ArrowRight className="h-3 w-3" />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </>
      )}

      {activeTab === "past" && pastInterviews.some((i) => i.notes) && (
        <div className="space-y-4">
          <SectionHeader
            title="Interview Notes"
            description="Feedback and notes from your past interviews."
          />
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-1 lg:grid-cols-2">
            {pastInterviews
              .filter((i) => i.notes)
              .map((interview) => (
                <div
                  key={interview.id}
                  className="rounded-lg border border-border bg-card p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {interview.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {interview.company} &middot; {interview.date}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-medium",
                        statusColors[interview.status]
                      )}
                    >
                      {interview.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {interview.notes}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <User className="h-3 w-3" />
                    {interview.interviewer} &middot; {interview.interviewerRole}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
