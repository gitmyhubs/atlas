"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  Download,
  ArrowRight,
  XCircle,
  Clock,
  CheckCircle2,
  ExternalLink,
  Star,
  MessageSquare,
  Link as LinkIcon,
  Pin,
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { MoveCandidateStageDialog, type Stage, stageVariant } from "@/components/move-candidate-stage-dialog";
import { ScheduleInterviewModal } from "@/components/schedule-interview-modal";
import { Timeline } from "@/components/dashboard/widgets/timeline";

const candidate = {
  id: "CAND-4521",
  name: "Sarah Chen",
  email: "sarah.chen@email.com",
  phone: "+1 (415) 555-0142",
  location: "San Francisco, CA",
  initials: "SC",
  appliedJob: "Senior Frontend Engineer",
  experience: "7 years",
  education: "M.S. Computer Science, Stanford University",
  currentStage: "Interview",
  assignedRecruiter: "Sarah Mitchell",
  assessmentStatus: "Completed",
  interviewStatus: "2nd Round",
  appliedDate: "Jul 15, 2026",
  lastActivity: "2 hours ago",
  resumeSummary:
    "Experienced frontend engineer with 7+ years of expertise in React, TypeScript, and modern web technologies. Led a team of 5 engineers at TechCorp, delivering a redesign that improved user engagement by 35%. Passionate about performance optimization and accessibility. Published speaker at ReactConf 2025.",
  skills: [
    { name: "React", level: "Expert" },
    { name: "TypeScript", level: "Expert" },
    { name: "Next.js", level: "Expert" },
    { name: "Tailwind CSS", level: "Advanced" },
    { name: "GraphQL", level: "Advanced" },
    { name: "Node.js", level: "Intermediate" },
    { name: "Figma", level: "Intermediate" },
    { name: "Jest / Vitest", level: "Advanced" },
    { name: "Storybook", level: "Advanced" },
    { name: "CI/CD", level: "Intermediate" },
  ],
  experienceList: [
    {
      id: "1",
      role: "Senior Frontend Engineer",
      company: "TechCorp Inc.",
      duration: "Jan 2022 – Present",
      description:
        "Led a team of 5 engineers in a complete UI redesign using React and TypeScript. Improved application performance by 40% through code splitting and lazy loading. Implemented a shared component library used across 3 product teams.",
    },
    {
      id: "2",
      role: "Frontend Developer",
      company: "StartupXYZ",
      duration: "Jun 2019 – Dec 2021",
      description:
        "Built and maintained the core product interface serving 500K+ users. Migrated legacy jQuery codebase to React, reducing bug reports by 60%. Introduced automated testing, achieving 85% code coverage.",
    },
    {
      id: "3",
      role: "Junior Web Developer",
      company: "Digital Agency Co.",
      duration: "Aug 2017 – May 2019",
      description:
        "Developed responsive web applications for 20+ clients across various industries. Collaborated with designers to implement pixel-perfect UIs. Optimized site performance, achieving 90+ Lighthouse scores.",
    },
  ],
  educationList: [
    {
      id: "1",
      degree: "M.S. Computer Science",
      school: "Stanford University",
      year: "2015 – 2017",
      details: "Focus on Human-Computer Interaction. GPA: 3.9/4.0",
    },
    {
      id: "2",
      degree: "B.S. Computer Science",
      school: "UC Berkeley",
      year: "2011 – 2015",
      details: "Dean's List. Minor in Design Innovation.",
    },
  ],
  portfolioLinks: [
    { label: "GitHub", url: "https://github.com/sarahchen" },
    { label: "LinkedIn", url: "https://linkedin.com/in/sarahchen" },
    { label: "Personal Website", url: "https://sarahchen.dev" },
    { label: "Dev.to Blog", url: "https://dev.to/sarahchen" },
  ],
  overallScore: 90,
  assessmentHistory: [
    {
      id: "1",
      name: "Technical Coding Challenge",
      technology: "React / TypeScript",
      difficulty: "Hard",
      score: 92,
      maxScore: 100,
      completedDate: "Jul 18, 2026",
      status: "Passed",
    },
    {
      id: "2",
      name: "System Design Assessment",
      technology: "System Architecture",
      difficulty: "Hard",
      score: 88,
      maxScore: 100,
      completedDate: "Jul 20, 2026",
      status: "Passed",
    },
    {
      id: "3",
      name: "Take-Home Project",
      technology: "Full Stack (Next.js, Prisma)",
      difficulty: "Medium",
      score: 95,
      maxScore: 100,
      completedDate: "Jul 17, 2026",
      status: "Passed",
    },
    {
      id: "4",
      name: "Culture Fit Questionnaire",
      technology: "General",
      difficulty: "Medium",
      score: null,
      maxScore: 100,
      completedDate: null,
      status: "Pending",
    },
  ],
  interviewList: [
    {
      id: "1",
      type: "Phone Screening",
      interviewer: "Sarah Mitchell",
      dateTime: "Jul 16, 2026 10:00 AM",
      status: "Completed",
      feedbackStatus: "Positive",
    },
    {
      id: "2",
      type: "Technical Interview",
      interviewer: "Mike Reynolds",
      dateTime: "Jul 19, 2026 2:00 PM",
      status: "Completed",
      feedbackStatus: "Positive",
    },
    {
      id: "3",
      type: "System Design Round",
      interviewer: "Amanda Lee",
      dateTime: "Jul 21, 2026 11:00 AM",
      status: "Completed",
      feedbackStatus: "Positive",
    },
    {
      id: "4",
      type: "Team Interview",
      interviewer: "Various",
      dateTime: "Scheduled: Jul 24, 2026",
      status: "Scheduled",
      feedbackStatus: "Pending",
    },
    {
      id: "5",
      type: "Final Round",
      interviewer: "TBD",
      dateTime: "Pending",
      status: "Upcoming",
      feedbackStatus: "Pending",
    },
  ],
  activityTimeline: [
    { id: "1", action: "Applied", timestamp: "Jul 15, 2026", status: "completed" as const },
    { id: "2", action: "Resume Reviewed", timestamp: "Jul 16, 2026", status: "completed" as const },
    { id: "3", action: "Assessment Assigned", timestamp: "Jul 16, 2026", status: "completed" as const },
    { id: "4", action: "Assessment Completed", timestamp: "Jul 20, 2026", status: "completed" as const },
    { id: "5", action: "Interview Scheduled", timestamp: "Jul 16, 2026", status: "completed" as const },
    { id: "6", action: "Interview Completed", timestamp: "Jul 21, 2026", status: "active" as const },
  ],
  interviewTimeline: [
    {
      id: "1",
      title: "Phone Screening",
      description: "Initial call with recruiter Sarah Mitchell. Discussed role expectations and salary requirements.",
      timestamp: "Jul 16, 2026",
      status: "completed" as const,
    },
    {
      id: "2",
      title: "Technical Interview",
      description: "Live coding session with Lead Engineer. React component design and API integration.",
      timestamp: "Jul 19, 2026",
      status: "completed" as const,
    },
    {
      id: "3",
      title: "System Design Round",
      description: "Architecture discussion with Engineering Manager. Scalability and performance topics.",
      timestamp: "Jul 21, 2026",
      status: "active" as const,
    },
    {
      id: "4",
      title: "Team Interview",
      description: "Meet the team session with 3 engineers. Cultural fit and collaboration style.",
      timestamp: "Scheduled: Jul 24, 2026",
      status: "pending" as const,
    },
    {
      id: "5",
      title: "Final Round",
      description: "VP of Engineering conversation. Career goals and company vision alignment.",
      timestamp: "Pending",
      status: "pending" as const,
    },
  ],
  notes: [
    {
      id: "1",
      author: "Sarah Mitchell",
      authorInitials: "SM",
      content: "Candidate seems very enthusiastic about the role. Strong communication skills. Salary expectations align with our range.",
      createdAt: "Jul 16, 2026 3:45 PM",
      pinned: true,
    },
    {
      id: "2",
      author: "Technical Interviewer",
      authorInitials: "TI",
      content: "Excellent problem-solving skills. Solved the coding challenge efficiently. Good understanding of React patterns and performance optimization.",
      createdAt: "Jul 19, 2026 5:20 PM",
      pinned: false,
    },
    {
      id: "3",
      author: "Engineering Manager",
      authorInitials: "EM",
      content: "Strong system design skills. Proposed a scalable architecture with clear trade-offs. Would be a great addition to the team.",
      createdAt: "Jul 21, 2026 4:10 PM",
      pinned: false,
    },
    {
      id: "4",
      author: "Sarah Mitchell",
      authorInitials: "SM",
      content: "Followed up regarding team interview scheduling. Candidate confirmed availability for Jul 24.",
      createdAt: "Jul 22, 2026 10:30 AM",
      pinned: false,
    },
  ],
};

const historyStatusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Passed: "default",
  Failed: "destructive",
  Pending: "secondary",
};

const difficultyVariant: Record<string, "default" | "secondary" | "outline"> = {
  Easy: "secondary",
  Medium: "outline",
  Hard: "default",
};

const interviewStatusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Completed: "default",
  Scheduled: "secondary",
  Upcoming: "outline",
  Cancelled: "destructive",
};

const feedbackVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Positive: "default",
  Neutral: "secondary",
  Negative: "destructive",
  Pending: "outline",
};

export default function CandidateDetailPage() {
  const [moveStageDialogOpen, setMoveStageDialogOpen] = useState(false);
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedStage, setSelectedStage] = useState<Stage>(candidate.currentStage as Stage);
  const [newNote, setNewNote] = useState("");

  const handleSaveStage = (stage: Stage) => {
    setSelectedStage(stage);
  };

  const handleScheduleInterview = () => {
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title={candidate.name}
        description={`${candidate.appliedJob} · Applied ${candidate.appliedDate}`}
        breadcrumb={
          <div className="mb-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/company/candidates" className="transition-colors hover:text-foreground">
              Candidates
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{candidate.id}</span>
          </div>
        }
        action={
          <div className="flex items-center gap-2" role="toolbar" aria-label="Candidate actions">
            <Button variant="default" size="sm" onClick={() => setMoveStageDialogOpen(true)}>
              <ArrowRight className="mr-1 size-3.5" />
              <span className="hidden sm:inline">Move Stage</span>
              <span className="sm:hidden">Move</span>
            </Button>

            <Button variant="outline" size="sm" onClick={() => setScheduleDialogOpen(true)}>
              <Calendar className="mr-1 size-3.5" />
              <span className="hidden sm:inline">Schedule Interview</span>
              <span className="sm:hidden">Schedule</span>
            </Button>

            <Button variant="outline" size="sm" aria-label="Download Resume">
              <Download className="mr-1 size-3.5" />
              <span className="hidden sm:inline">Download Resume</span>
              <span className="sm:hidden">Download</span>
            </Button>

            <Button variant="outline" size="sm" onClick={() => setRejectDialogOpen(true)} aria-label="Reject candidate">
              <XCircle className="mr-1 size-3.5 text-destructive" />
              <span className="hidden sm:inline">Reject</span>
            </Button>
          </div>
        }
      />

      {/* Two-column layout */}
      <div className="grid gap-4 lg:grid-cols-7">
        {/* Main content - 5 cols */}
        <div className="space-y-4 lg:col-span-5">
          {/* Candidate Information */}
          <Card>
            <CardHeader>
              <CardTitle>Candidate Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-4">
                <Avatar className="size-16">
                  <AvatarFallback className="text-lg">{candidate.initials}</AvatarFallback>
                </Avatar>
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{candidate.name}</h3>
                    <p className="text-sm text-muted-foreground">{candidate.appliedJob}</p>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="size-4" />
                      <span>{candidate.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="size-4" />
                      <span>{candidate.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="size-4" />
                      <span>{candidate.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Briefcase className="size-4" />
                      <span>{candidate.experience}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <GraduationCap className="size-4" />
                      <span>{candidate.education}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="size-4" />
                      <span>Applied {candidate.appliedDate}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resume Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Resume Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {candidate.resumeSummary}
              </p>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
              <CardDescription>Technical proficiency and expertise levels.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {candidate.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between rounded-lg border border-border p-3"
                  >
                    <span className="text-sm font-medium text-foreground">{skill.name}</span>
                    <Badge
                      variant={
                        skill.level === "Expert"
                          ? "default"
                          : skill.level === "Advanced"
                            ? "secondary"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {skill.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card>
            <CardHeader>
              <CardTitle>Experience</CardTitle>
              <CardDescription>Professional work history.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {candidate.experienceList.map((exp, index) => (
                  <div key={exp.id} className="relative flex items-start gap-3 pb-6 last:pb-0">
                    {index < candidate.experienceList.length - 1 && (
                      <div className="absolute left-2.75 top-5 h-full w-px bg-border" />
                    )}
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Briefcase className="size-3 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm font-medium text-foreground">{exp.role}</p>
                        <span className="text-xs text-muted-foreground">{exp.duration}</span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-primary">{exp.company}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader>
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {candidate.educationList.map((edu, index) => (
                  <div key={edu.id} className="relative flex items-start gap-3 pb-6 last:pb-0">
                    {index < candidate.educationList.length - 1 && (
                      <div className="absolute left-2.75 top-5 h-full w-px bg-border" />
                    )}
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <GraduationCap className="size-3 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm font-medium text-foreground">{edu.degree}</p>
                        <span className="text-xs text-muted-foreground">{edu.year}</span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-primary">{edu.school}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{edu.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Portfolio Links */}
          <Card>
            <CardHeader>
              <CardTitle>Portfolio Links</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {candidate.portfolioLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm text-foreground transition-colors hover:bg-accent"
                  >
                    <LinkIcon className="size-4 shrink-0 text-muted-foreground" />
                    <span className="font-medium">{link.label}</span>
                    <ExternalLink className="ml-auto size-3.5 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Assessment History */}
          <Card>
            <CardHeader>
              <CardTitle>Assessment History</CardTitle>
              <CardDescription>Detailed assessment results and performance.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="hidden sm:grid sm:grid-cols-12 sm:gap-3 sm:pb-2 sm:mb-1 sm:border-b sm:border-border">
                <div className="sm:col-span-3"><p className="text-xs font-medium text-muted-foreground">Assessment</p></div>
                <div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">Technology</p></div>
                <div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">Difficulty</p></div>
                <div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">Score</p></div>
                <div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">Date</p></div>
                <div className="sm:col-span-1"><p className="text-xs font-medium text-muted-foreground">Status</p></div>
              </div>
              <div className="divide-y divide-border">
                {candidate.assessmentHistory.map((a) => (
                  <div key={a.id} className="grid grid-cols-1 gap-1.5 py-3 sm:grid-cols-12 sm:items-center sm:gap-3 sm:py-2.5">
                    <p className="text-sm font-medium text-foreground sm:col-span-3">{a.name}</p>
                    <p className="text-sm text-muted-foreground sm:col-span-2">
                      <span className="text-xs text-muted-foreground sm:hidden">Technology: </span>{a.technology}
                    </p>
                    <div className="sm:col-span-2">
                      <span className="text-xs text-muted-foreground sm:hidden">Difficulty: </span>
                      <Badge variant={difficultyVariant[a.difficulty]} className="text-xs">{a.difficulty}</Badge>
                    </div>
                    <p className="text-sm font-semibold text-foreground sm:col-span-2">
                      {a.score !== null ? `${a.score}%` : "—"}
                    </p>
                    <p className="text-sm text-muted-foreground sm:col-span-2">
                      <span className="text-xs text-muted-foreground sm:hidden">Date: </span>{a.completedDate ?? "—"}
                    </p>
                    <div className="sm:col-span-1">
                      <Badge variant={historyStatusVariant[a.status]} className="text-xs">{a.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Interview Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Interview Timeline</CardTitle>
              <CardDescription>All scheduled and completed interviews.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="hidden sm:grid sm:grid-cols-12 sm:gap-3 sm:pb-2 sm:mb-1 sm:border-b sm:border-border">
                <div className="sm:col-span-3"><p className="text-xs font-medium text-muted-foreground">Type</p></div>
                <div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">Interviewer</p></div>
                <div className="sm:col-span-3"><p className="text-xs font-medium text-muted-foreground">Date & Time</p></div>
                <div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">Status</p></div>
                <div className="sm:col-span-2"><p className="text-xs font-medium text-muted-foreground">Feedback</p></div>
              </div>
              <div className="divide-y divide-border">
                {candidate.interviewList.map((interview) => (
                  <div key={interview.id} className="grid grid-cols-1 gap-1.5 py-3 sm:grid-cols-12 sm:items-center sm:gap-3 sm:py-2.5">
                    <p className="text-sm font-medium text-foreground sm:col-span-3">{interview.type}</p>
                    <p className="text-sm text-muted-foreground sm:col-span-2">
                      <span className="text-xs text-muted-foreground sm:hidden">Interviewer: </span>{interview.interviewer}
                    </p>
                    <p className="text-sm text-muted-foreground sm:col-span-3">
                      <span className="text-xs text-muted-foreground sm:hidden">Date: </span>{interview.dateTime}
                    </p>
                    <div className="sm:col-span-2">
                      <Badge variant={interviewStatusVariant[interview.status]} className="text-xs">{interview.status}</Badge>
                    </div>
                    <div className="sm:col-span-2">
                      <Badge variant={feedbackVariant[interview.feedbackStatus]} className="text-xs">{interview.feedbackStatus}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Activity Timeline</CardTitle>
              <CardDescription>Candidate journey and progress tracking.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-0">
                {candidate.activityTimeline.map((activity, index) => (
                  <div key={activity.id} className="relative flex items-start gap-3 pb-6 last:pb-0">
                    {index < candidate.activityTimeline.length - 1 && (
                      <div className="absolute left-2.75 top-5 h-full w-px bg-border" />
                    )}
                    <div
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full ${
                        activity.status === "completed" ? "bg-primary/10" : "bg-primary"
                      }`}
                    >
                      {activity.status === "completed" ? (
                        <CheckCircle2 className="size-3 text-primary" />
                      ) : (
                        <Clock className="size-3 text-primary-foreground" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="text-sm font-medium text-foreground">
                        {activity.action}
                        {activity.status === "active" && (
                          <span className="ml-2 inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                            In Progress
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Candidate Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
              <CardDescription>Internal notes and feedback from the hiring team.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Add Note */}
              <div className="flex gap-3">
                <Avatar size="sm">
                  <AvatarFallback>SM</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <Textarea
                    placeholder="Add a note about this candidate..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    className="min-h-20 text-sm"
                  />
                  <Button size="sm" disabled={!newNote.trim()} aria-label="Add note">
                    <MessageSquare className="mr-1 size-3.5" />
                    Add Note
                  </Button>
                </div>
              </div>

              {/* Pinned Note */}
              {candidate.notes.filter((n) => n.pinned).map((note) => (
                <div
                  key={note.id}
                  className="rounded-lg border-2 border-primary/20 bg-primary/3 p-4"
                >
                  <div className="flex items-center gap-2">
                    <Pin className="size-3.5 text-primary" />
                    <span className="text-xs font-medium text-primary">Pinned</span>
                  </div>
                  <div className="mt-3 flex gap-3">
                    <Avatar size="sm">
                      <AvatarFallback>{note.authorInitials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium text-foreground">{note.author}</p>
                      <p className="text-sm text-muted-foreground">{note.content}</p>
                      <p className="text-xs text-muted-foreground">{note.createdAt}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Recent Notes */}
              <div>
                <h4 className="mb-3 text-sm font-medium text-foreground">Recent Notes</h4>
                <div className="space-y-3">
                  {candidate.notes.filter((n) => !n.pinned).slice(0, 3).map((note) => (
                    <div key={note.id} className="flex gap-3 rounded-lg border border-border p-3">
                      <Avatar size="sm">
                        <AvatarFallback>{note.authorInitials}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium text-foreground">{note.author}</p>
                          <span className="shrink-0 text-xs text-muted-foreground">{note.createdAt}</span>
                        </div>
                        <p className="line-clamp-2 text-sm text-muted-foreground">{note.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes Timeline */}
              <div className="border-t border-border pt-4">
                <Timeline
                  title=""
                  items={candidate.notes.map((n) => ({
                    id: n.id,
                    title: n.author,
                    description: n.content,
                    timestamp: n.createdAt,
                    status: "completed" as const,
                  }))}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - 2 cols */}
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Candidate Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <ArrowRight className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Current Stage</p>
                  <Badge variant={stageVariant[selectedStage]} className="mt-1">
                    {selectedStage}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <User className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Assigned Recruiter</p>
                  <p className="text-sm font-medium text-foreground">
                    {candidate.assignedRecruiter}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Briefcase className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Applied Job</p>
                  <p className="text-sm font-medium text-foreground">
                    {candidate.appliedJob}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Calendar className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Application Date</p>
                  <p className="text-sm font-medium text-foreground">
                    {candidate.appliedDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Star className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Overall Score</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-2xl font-bold text-foreground">{candidate.overallScore}</span>
                    <span className="text-sm text-muted-foreground">/ 100</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Move Stage Dialog */}
      <MoveCandidateStageDialog
        open={moveStageDialogOpen}
        onOpenChange={setMoveStageDialogOpen}
        candidateName={candidate.name}
        currentStage={selectedStage}
        onSave={handleSaveStage}
      />

      {/* Schedule Interview Dialog */}
      <ScheduleInterviewModal
        open={scheduleDialogOpen}
        onOpenChange={setScheduleDialogOpen}
        candidateName={candidate.name}
        onSchedule={handleScheduleInterview}
      />

      {/* Reject Confirmation Dialog */}
      <ConfirmationDialog
        open={rejectDialogOpen}
        onOpenChange={setRejectDialogOpen}
        title="Reject Candidate"
        description={`Are you sure you want to reject ${candidate.name}? This action cannot be undone.`}
        confirmLabel="Reject"
        variant="destructive"
        onConfirm={() => setRejectDialogOpen(false)}
      />
    </div>
  );
}
