"use client";

import { useState } from "react";
import {
  Users,
  CheckCircle2,
  XCircle,
  TrendingUp,
  BarChart3,
  Eye,
  FileText,
  Download,
  Clock,
  Target,
  Percent,
  AlertCircle,
  Calendar,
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
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DataTable, type DataTableColumn } from "@/components/dashboard/data-table";
import { ActionMenu } from "@/components/ui/action-menu";

type ResultStatus = "Completed" | "In Progress" | "Not Started";
type Recommendation = "Pass" | "Fail" | "Review";

type AssessmentResult = Record<string, unknown> & {
  id: string;
  candidateName: string;
  candidateInitials: string;
  candidateId: string;
  score: number | null;
  completionTime: string | null;
  status: ResultStatus;
  submitted: string | null;
  recommendation: Recommendation | null;
};

const PASSING_SCORE = 70;

const results: AssessmentResult[] = [
  { id: "r1", candidateName: "Alice Johnson", candidateInitials: "AJ", candidateId: "c1", score: 92, completionTime: "48 min", status: "Completed", submitted: "Jul 18, 2026", recommendation: "Pass" },
  { id: "r2", candidateName: "Bob Smith", candidateInitials: "BS", candidateId: "c2", score: 78, completionTime: "52 min", status: "Completed", submitted: "Jul 19, 2026", recommendation: "Pass" },
  { id: "r3", candidateName: "Carol Davis", candidateInitials: "CD", candidateId: "c3", score: 95, completionTime: "41 min", status: "Completed", submitted: "Jul 17, 2026", recommendation: "Pass" },
  { id: "r4", candidateName: "David Lee", candidateInitials: "DL", candidateId: "c4", score: 88, completionTime: "55 min", status: "Completed", submitted: "Jul 20, 2026", recommendation: "Pass" },
  { id: "r5", candidateName: "Emma Wilson", candidateInitials: "EW", candidateId: "c5", score: 62, completionTime: "58 min", status: "Completed", submitted: "Jul 18, 2026", recommendation: "Fail" },
  { id: "r6", candidateName: "Frank Brown", candidateInitials: "FB", candidateId: "c6", score: null, completionTime: null, status: "In Progress", submitted: null, recommendation: null },
  { id: "r7", candidateName: "Grace Taylor", candidateInitials: "GT", candidateId: "c7", score: null, completionTime: null, status: "In Progress", submitted: null, recommendation: null },
  { id: "r8", candidateName: "Henry Martinez", candidateInitials: "HM", candidateId: "c8", score: null, completionTime: null, status: "Not Started", submitted: null, recommendation: null },
  { id: "r9", candidateName: "Ivy Chen", candidateInitials: "IC", candidateId: "c9", score: null, completionTime: null, status: "Not Started", submitted: null, recommendation: null },
  { id: "r10", candidateName: "Jack Anderson", candidateInitials: "JA", candidateId: "c10", score: 98, completionTime: "38 min", status: "Completed", submitted: "Jul 16, 2026", recommendation: "Pass" },
  { id: "r11", candidateName: "Karen White", candidateInitials: "KW", candidateId: "c11", score: 71, completionTime: "50 min", status: "Completed", submitted: "Jul 21, 2026", recommendation: "Pass" },
  { id: "r12", candidateName: "Leo Garcia", candidateInitials: "LG", candidateId: "c12", score: 54, completionTime: "62 min", status: "Completed", submitted: "Jul 20, 2026", recommendation: "Fail" },
];

const statusVariant: Record<ResultStatus, "default" | "secondary" | "outline"> = {
  Completed: "default",
  "In Progress": "outline",
  "Not Started": "secondary",
};

const recommendationVariant: Record<Recommendation, "default" | "destructive" | "outline"> = {
  Pass: "default",
  Fail: "destructive",
  Review: "outline",
};

const recommendationIcon: Record<Recommendation, typeof CheckCircle2> = {
  Pass: CheckCircle2,
  Fail: XCircle,
  Review: AlertCircle,
};

export default function AssessmentResultsPage() {
  const [assessment] = useState({
    title: "Frontend Fundamentals",
    role: "Senior Frontend",
    technology: "React",
    passingScore: PASSING_SCORE,
  });

  const completedResults = results.filter((r) => r.status === "Completed");
  const passedCount = completedResults.filter((r) => r.recommendation === "Pass").length;
  const failedCount = completedResults.filter((r) => r.recommendation === "Fail").length;
  const averageScore = Math.round(
    completedResults.reduce((sum, r) => sum + (r.score ?? 0), 0) / completedResults.length
  );
  const passRate = Math.round((passedCount / completedResults.length) * 100);

  const completedTimes = completedResults
    .map((r) => r.completionTime)
    .filter((t): t is string => t !== null)
    .map((t) => parseInt(t));
  const avgTime = completedTimes.length
    ? `${Math.round(completedTimes.reduce((a, b) => a + b, 0) / completedTimes.length)} min`
    : "\u2014";

  const columns: DataTableColumn<AssessmentResult>[] = [
    {
      key: "candidateName",
      header: "Candidate",
      className: "min-w-44",
      render: (item) => (
        <div className="flex items-center gap-2.5">
          <Avatar size="sm">
            <AvatarFallback>{item.candidateInitials}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium text-foreground">{item.candidateName}</span>
        </div>
      ),
    },
    {
      key: "score",
      header: "Score",
      className: "min-w-20",
      render: (item) => {
        if (item.score === null) return <span className="text-sm text-muted-foreground">\u2014</span>;
        const color = item.score >= PASSING_SCORE ? "text-green-600" : "text-red-600";
        return <span className={`text-sm font-semibold ${color}`}>{item.score}%</span>;
      },
    },
    {
      key: "completionTime",
      header: "Completion Time",
      className: "min-w-28",
      render: (item) => (
        <span className="text-sm text-muted-foreground">
          {item.completionTime ?? "\u2014"}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      className: "min-w-24",
      render: (item) => (
        <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
      ),
    },
    {
      key: "submitted",
      header: "Submitted",
      className: "min-w-28",
      render: (item) => (
        <span className="text-sm text-muted-foreground">
          {item.submitted ?? "\u2014"}
        </span>
      ),
    },
    {
      key: "recommendation",
      header: "Recommendation",
      className: "min-w-28",
      render: (item) => {
        if (!item.recommendation) return <span className="text-sm text-muted-foreground">\u2014</span>;
        const Icon = recommendationIcon[item.recommendation];
        return (
          <div className="flex items-center gap-1.5">
            <Icon className={`size-3.5 ${
              item.recommendation === "Pass" ? "text-green-600" :
              item.recommendation === "Fail" ? "text-red-600" :
              "text-amber-600"
            }`} />
            <Badge variant={recommendationVariant[item.recommendation]}>
              {item.recommendation}
            </Badge>
          </div>
        );
      },
    },
    {
      key: "actions",
      header: "Actions",
      className: "w-12",
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      render: (_item) => (
        <ActionMenu
          items={[
            {
              label: "View Candidate",
              icon: Eye,
              onClick: () => {},
            },
            {
              label: "View Submission",
              icon: FileText,
              onClick: () => {},
            },
            {
              label: "Download Report",
              icon: Download,
              onClick: () => {},
            },
          ]}
          align="end"
        />
      ),
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="Assessment Results"
        description={`${assessment.title} · ${assessment.role}`}
        breadcrumb={
          <div className="mb-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/company/assessments" className="transition-colors hover:text-foreground">
              Assessments
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link
              href={`/company/assessments/1`}
              className="transition-colors hover:text-foreground"
            >
              {assessment.title}
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">Results</span>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-7">
        {/* Main content */}
        <div className="space-y-4 lg:col-span-5">
          {/* Stats summary */}
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
              <CardDescription>
                Overall performance metrics for this assessment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-green-100">
                      <CheckCircle2 className="size-3.5 text-green-600" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Passed</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{passedCount}</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-red-100">
                      <XCircle className="size-3.5 text-red-600" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Failed</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{failedCount}</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <TrendingUp className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Avg Score</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{averageScore}%</p>
                </div>

                <div className="rounded-lg border border-border p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <BarChart3 className="size-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">Pass Rate</p>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-foreground">{passRate}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results table */}
          <Card>
            <CardHeader>
              <CardTitle>Results</CardTitle>
              <CardDescription>
                All candidate submissions and their performance.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={columns}
                data={results}
                searchKey="candidateName"
                searchPlaceholder="Search candidates..."
                pageSize={10}
                emptyMessage="No results found."
                renderMobileCard={(item) => (
                  <div className="relative rounded-lg border border-border bg-card p-3 pr-10">
                    <div className="absolute top-2 right-2">
                      <ActionMenu
                        items={[
                          { label: "View Candidate", icon: Eye, onClick: () => {} },
                          { label: "View Submission", icon: FileText, onClick: () => {} },
                          { label: "Download Report", icon: Download, onClick: () => {} },
                        ]}
                      />
                    </div>
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <Avatar size="sm">
                          <AvatarFallback>{item.candidateInitials}</AvatarFallback>
                        </Avatar>
                        <p className="text-sm font-medium text-foreground truncate">{item.candidateName}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
                        {item.recommendation && (
                          <div className="flex items-center gap-1.5">
                            {(() => {
                              const RecIcon = recommendationIcon[item.recommendation];
                              return <RecIcon className={`size-3.5 ${
                                item.recommendation === "Pass" ? "text-green-600" :
                                item.recommendation === "Fail" ? "text-red-600" :
                                "text-amber-600"
                              }`} />;
                            })()}
                            <Badge variant={recommendationVariant[item.recommendation!]}>
                              {item.recommendation}
                            </Badge>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          {item.score !== null ? (
                            <span className={`font-semibold ${item.score >= PASSING_SCORE ? "text-green-600" : "text-red-600"}`}>
                              Score: {item.score}%
                            </span>
                          ) : (
                            "Score: \u2014"
                          )}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {item.completionTime ?? "\u2014"}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {item.submitted ?? "\u2014"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Assessment Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Passing Score</p>
                  <p className="text-sm font-medium text-foreground">{assessment.passingScore}%</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Candidates</p>
                  <p className="text-sm font-medium text-foreground">{results.length}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-green-100">
                  <CheckCircle2 className="size-3.5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Completed</p>
                  <p className="text-sm font-medium text-foreground">{completedResults.length}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-100">
                  <Clock className="size-3.5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Avg Completion Time</p>
                  <p className="text-sm font-medium text-foreground">{avgTime}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="size-3.5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Average Score</p>
                  <p className="text-sm font-medium text-foreground">{averageScore}%</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Percent className="size-3.5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Pass Rate</p>
                  <p className="text-sm font-medium text-foreground">{passRate}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
