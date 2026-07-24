"use client";

import {
  ArrowLeft,
  Download,
  User,
  Mail,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Target,
  TrendingUp,
  Star,
  FileText,
  Zap,
  Shield,
  Brain,
  Lightbulb,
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

type Recommendation = "Pass" | "Fail";

type SectionScore = {
  section: string;
  score: number;
  maxScore: number;
};

type TimelineStep = {
  step: string;
  timestamp: string;
  status: "completed" | "active";
};

type CandidateReport = {
  candidateId: string;
  candidateName: string;
  candidateInitials: string;
  email: string;
  role: string;
  assessmentTitle: string;
  assessmentRole: string;
  overallScore: number;
  passingScore: number;
  recommendation: Recommendation;
  completionTime: string;
  completedDate: string;
  sectionScores: SectionScore[];
  aiFeedback: string;
  strengths: string[];
  areasToImprove: string[];
  timeline: TimelineStep[];
};

const candidateReport: CandidateReport = {
  candidateId: "c1",
  candidateName: "Alice Johnson",
  candidateInitials: "AJ",
  email: "alice.johnson@email.com",
  role: "Senior Frontend Engineer",
  assessmentTitle: "Frontend Fundamentals",
  assessmentRole: "Senior Frontend",
  overallScore: 92,
  passingScore: 70,
  recommendation: "Pass",
  completionTime: "48 min",
  completedDate: "Jul 18, 2026",
  sectionScores: [
    { section: "React Components", score: 95, maxScore: 100 },
    { section: "CSS Layout & Positioning", score: 88, maxScore: 100 },
    { section: "State Management", score: 90, maxScore: 100 },
    { section: "API Integration", score: 94, maxScore: 100 },
  ],
  aiFeedback:
    "Alice demonstrated exceptional proficiency across all assessment sections. Her React component architecture showed deep understanding of composition patterns, hooks lifecycle, and performance optimization techniques. The CSS solutions were clean and responsive, demonstrating strong grasp of modern layout systems. Her state management approach was well-structured with clear data flow. API integration code showed proper error handling and loading states. Overall, a strong candidate who exceeds expectations for the Senior Frontend role.",
  strengths: [
    "Deep understanding of React component architecture and hooks",
    "Excellent problem-solving approach with clean, maintainable code",
    "Strong CSS layout skills including responsive design patterns",
    "Proper error handling and edge case consideration in API calls",
    "Consistent code style following modern best practices",
  ],
  areasToImprove: [
    "Could explore more advanced state management patterns like signals",
    "Consider adding performance profiling in development workflow",
    "Opportunity to deepen knowledge of testing strategies beyond unit tests",
  ],
  timeline: [
    { step: "Assessment Started", timestamp: "Jul 18, 2026 · 2:00 PM", status: "completed" },
    { step: "React Components Section", timestamp: "Jul 18, 2026 · 2:12 PM", status: "completed" },
    { step: "CSS Layout Section", timestamp: "Jul 18, 2026 · 2:25 PM", status: "completed" },
    { step: "State Management Section", timestamp: "Jul 18, 2026 · 2:34 PM", status: "completed" },
    { step: "API Integration Section", timestamp: "Jul 18, 2026 · 2:42 PM", status: "completed" },
    { step: "Assessment Submitted", timestamp: "Jul 18, 2026 · 2:48 PM", status: "completed" },
  ],
};

const recommendationVariant: Record<Recommendation, "default" | "destructive"> = {
  Pass: "default",
  Fail: "destructive",
};

const recommendationIcon: Record<Recommendation, typeof CheckCircle2> = {
  Pass: CheckCircle2,
  Fail: XCircle,
};

const sectionIcons = [Zap, Brain, Shield, FileText];

export default function CandidateAssessmentReportPage() {
  const report = candidateReport;
  const RecIcon = recommendationIcon[report.recommendation];
  const scoreColor =
    report.overallScore >= report.passingScore ? "text-green-600" : "text-red-600";
  const scoreBg =
    report.overallScore >= report.passingScore ? "bg-green-100" : "bg-red-100";

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title={`${report.candidateName} — Assessment Report`}
        description={`${report.assessmentTitle} · ${report.assessmentRole}`}
        breadcrumb={
          <div className="mb-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link
              href="/company/assessments"
              className="transition-colors hover:text-foreground"
            >
              Assessments
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link
              href={`/company/assessments/1`}
              className="transition-colors hover:text-foreground"
            >
              {report.assessmentTitle}
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link
              href={`/company/assessments/1/results`}
              className="transition-colors hover:text-foreground"
            >
              Results
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{report.candidateName}</span>
          </div>
        }
        action={
          <div className="flex items-center gap-2">
            <Link href={`/company/assessments/1/results`}>
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-1 size-3.5" />
                <span className="hidden sm:inline">Back</span>
              </Button>
            </Link>
            <Button variant="default" size="sm">
              <Download className="mr-1 size-3.5" />
              <span className="hidden sm:inline">Download Report</span>
              <span className="sm:hidden">Download</span>
            </Button>
          </div>
        }
      />

      {/* Two-column layout */}
      <div className="grid gap-4 lg:grid-cols-7">
        {/* Main content - 5 cols */}
        <div className="space-y-4 lg:col-span-5">
          {/* Candidate Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Candidate Summary</CardTitle>
              <CardDescription>
                Overview of the candidate and their assessment details.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-4">
                <Avatar className="size-16">
                  <AvatarFallback className="text-lg">
                    {report.candidateInitials}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {report.candidateName}
                    </h3>
                    <p className="text-sm text-muted-foreground">{report.role}</p>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="size-4" />
                      <span>{report.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <FileText className="size-4" />
                      <span>{report.assessmentTitle}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="size-4" />
                      <span>Completed {report.completedDate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="size-4" />
                      <span>Time taken: {report.completionTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Overall Score */}
          <Card>
            <CardHeader>
              <CardTitle>Overall Score</CardTitle>
              <CardDescription>
                Candidate&apos;s total assessment performance.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                <div
                  className={`flex size-24 shrink-0 items-center justify-center rounded-full ${scoreBg} sm:size-28`}
                >
                  <div className="text-center">
                    <p className={`text-3xl font-bold ${scoreColor} sm:text-4xl`}>
                      {report.overallScore}
                    </p>
                    <p className="text-xs text-muted-foreground">/ 100</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <RecIcon
                      className={`size-4 ${
                        report.recommendation === "Pass"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    />
                    <Badge variant={recommendationVariant[report.recommendation]}>
                      {report.recommendation}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Target className="size-4" />
                    <span>Passing score: {report.passingScore}%</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <TrendingUp className="size-4" />
                    <span>
                      {report.overallScore - report.passingScore > 0 ? "+" : ""}
                      {report.overallScore - report.passingScore} above passing
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section Scores */}
          <Card>
            <CardHeader>
              <CardTitle>Section Scores</CardTitle>
              <CardDescription>
                Performance breakdown by assessment section.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {report.sectionScores.map((section, index) => {
                const SectionIcon = sectionIcons[index] ?? Target;
                const pct = Math.round((section.score / section.maxScore) * 100);
                return (
                  <div key={section.section} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <SectionIcon className="size-3.5 text-primary" />
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          {section.section}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-foreground">
                        {section.score}/{section.maxScore}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* AI Feedback */}
          <Card>
            <CardHeader>
              <CardTitle>AI Feedback</CardTitle>
              <CardDescription>
                Automated analysis of the candidate&apos;s performance.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Brain className="size-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">
                    Assessment Analysis
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {report.aiFeedback}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Strengths */}
          <Card>
            <CardHeader>
              <CardTitle>Strengths</CardTitle>
              <CardDescription>
                Key areas where the candidate excelled.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {report.strengths.map((strength, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-lg border border-border p-3"
                  >
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-green-100 mt-0.5">
                      <CheckCircle2 className="size-3.5 text-green-600" />
                    </div>
                    <span className="text-sm text-foreground">{strength}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Areas to Improve */}
          <Card>
            <CardHeader>
              <CardTitle>Areas to Improve</CardTitle>
              <CardDescription>
                Suggestions for candidate development.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {report.areasToImprove.map((area, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-lg border border-border p-3"
                  >
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-100 mt-0.5">
                      <Lightbulb className="size-3.5 text-amber-600" />
                    </div>
                    <span className="text-sm text-foreground">{area}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - 2 cols */}
        <div className="space-y-4 lg:col-span-2">
          {/* Completion Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Completion Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-0">
                {report.timeline.map((item, index) => (
                  <div
                    key={index}
                    className="relative flex items-start gap-3 pb-6 last:pb-0"
                  >
                    {index < report.timeline.length - 1 && (
                      <div className="absolute left-2.75 top-5 h-full w-px bg-border" />
                    )}
                    <div
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full ${
                        item.status === "completed"
                          ? "bg-primary/10"
                          : "bg-primary"
                      }`}
                    >
                      {item.status === "completed" ? (
                        <CheckCircle2 className="size-3 text-primary" />
                      ) : (
                        <Clock className="size-3 text-primary-foreground" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="text-sm font-medium text-foreground">
                        {item.step}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {item.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Assessment Details */}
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
                  <p className="text-xs text-muted-foreground">Assessment</p>
                  <p className="text-sm font-medium text-foreground">
                    {report.assessmentTitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <User className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Role</p>
                  <p className="text-sm font-medium text-foreground">
                    {report.assessmentRole}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Passing Score</p>
                  <p className="text-sm font-medium text-foreground">
                    {report.passingScore}%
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
                    {report.completionTime}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-green-100">
                  <Star className="size-3.5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Recommendation</p>
                  <Badge
                    variant={recommendationVariant[report.recommendation]}
                    className="mt-1"
                  >
                    {report.recommendation}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
