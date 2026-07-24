"use client";

import { useState } from "react";
import {
  FileText,
  Upload,
  Download,
  Eye,
  Replace,
  Clock,
  CheckCircle,
  History,
  Info,
  BarChart3,
} from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const currentResume = {
  id: "current",
  fileName: "sarah_chen_resume_v3.pdf",
  uploadDate: "July 5, 2026",
  fileSize: "287 KB",
  pages: 2,
  lastUpdated: "2 days ago",
  analyzed: true,
  atsScore: 87,
  atsBreakdown: {
    formatting: 92,
    keywords: 85,
    readability: 88,
    sections: 83,
  },
  extractedSkills: [
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "AWS",
  ],
  matchRoles: [
    { title: "Senior Frontend Developer", match: 94 },
    { title: "Full Stack Engineer", match: 88 },
    { title: "Tech Lead", match: 82 },
  ],
};

const versionHistory = [
  {
    id: "v3",
    version: "Version 3",
    fileName: "sarah_chen_resume_v3.pdf",
    uploadedAt: "Jul 5, 2026",
    fileSize: "287 KB",
    pages: 2,
    atsScore: 87,
    isCurrent: true,
  },
  {
    id: "v2",
    version: "Version 2",
    fileName: "sarah_chen_resume_v2.pdf",
    uploadedAt: "Jun 28, 2026",
    fileSize: "302 KB",
    pages: 2,
    atsScore: 81,
    isCurrent: false,
  },
  {
    id: "v1",
    version: "Version 1",
    fileName: "sarah_chen_resume_v1.pdf",
    uploadedAt: "Jun 15, 2026",
    fileSize: "345 KB",
    pages: 3,
    atsScore: 74,
    isCurrent: false,
  },
  {
    id: "v0",
    version: "Initial Upload",
    fileName: "resume_original.pdf",
    uploadedAt: "Jun 1, 2026",
    fileSize: "412 KB",
    pages: 3,
    atsScore: 68,
    isCurrent: false,
  },
];

function getScoreColor(score: number) {
  if (score >= 80) return "text-success";
  if (score >= 60) return "text-warning";
  return "text-error";
}

export default function CandidateResumePage() {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Resume"
        description="Upload, manage, and track your resume performance."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setViewerOpen(true)}>
              <Eye className="mr-1.5 size-3.5" />
              View Resume
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-1.5 size-3.5" />
              Download
            </Button>
          </div>
        }
      />

      {/* Current Resume & ATS Score */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Current Resume */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Current Resume</CardTitle>
            <CardDescription>Your active resume on file.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-4 rounded-lg border border-border p-4 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">
                  {currentResume.fileName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {currentResume.fileSize} · {currentResume.pages} pages · Uploaded{" "}
                  {currentResume.uploadDate}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewerOpen(true)}
                >
                  <Eye className="mr-1 size-3.5" />
                  View
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="mr-1 size-3.5" />
                  Download
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="size-4 text-success" />
                <span className="text-sm text-foreground">AI analysis completed</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="size-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Last updated {currentResume.lastUpdated}
                </span>
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                Extracted Skills
              </p>
              <div className="flex flex-wrap gap-1.5">
                {currentResume.extractedSkills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ATS Score */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="size-4" />
              ATS Score
            </CardTitle>
            <CardDescription>Applicant tracking system compatibility.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center">
              <div className="relative flex h-28 w-28 items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-muted/50"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray={`${(currentResume.atsScore / 100) * 264} 264`}
                    strokeLinecap="round"
                    className="text-primary"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-2xl font-bold ${getScoreColor(currentResume.atsScore)}`}>
                    {currentResume.atsScore}
                  </span>
                  <span className="text-[10px] text-muted-foreground">/100</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              {Object.entries(currentResume.atsBreakdown).map(([key, value]) => (
                <div key={key}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs capitalize text-muted-foreground">
                      {key}
                    </span>
                    <span className={`text-xs font-medium ${getScoreColor(value)}`}>
                      {value}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">
                  ATS scores are estimates based on common recruiter systems. Aim for 80+
                  for best results.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upload / Replace Resume */}
      <Card>
        <CardHeader>
          <CardTitle>Upload New Resume</CardTitle>
          <CardDescription>
            Replace your current resume with a new version. Your previous version will be
            saved in history.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-4 sm:p-8 text-center transition-colors ${
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-muted-foreground/50"
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
            }}
          >
            <Upload className="mb-3 sm:mb-4 h-8 w-8 text-muted-foreground" />
            <p className="mb-1 text-sm font-medium text-foreground">
              Drag and drop your resume here
            </p>
            <p className="mb-4 text-xs text-muted-foreground">
              PDF, DOC, or DOCX (max 5MB)
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button variant="outline" size="sm">
                <Upload className="mr-1.5 size-3.5" />
                Choose File
              </Button>
              <Button variant="ghost" size="sm">
                <Replace className="mr-1.5 size-3.5" />
                Replace Resume
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resume Version History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="size-4" />
            Version History
          </CardTitle>
          <CardDescription>
            All versions of your uploaded resume. Click to view or download any version.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Mobile: Card layout */}
          <div className="space-y-3 md:hidden">
            {versionHistory.map((version) => (
              <div
                key={version.id}
                className="rounded-lg border border-border p-3 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {version.version}
                    </span>
                    {version.isCurrent && (
                      <Badge variant="default" className="text-[10px]">
                        Current
                      </Badge>
                    )}
                  </div>
                  <span
                    className={`text-sm font-medium ${getScoreColor(version.atsScore)}`}
                  >
                    {version.atsScore}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="size-4 shrink-0 text-muted-foreground" />
                  <span className="truncate text-sm text-muted-foreground">
                    {version.fileName}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{version.uploadedAt} · {version.fileSize}</span>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon-sm" className="min-h-11 min-w-11 md:min-h-0 md:min-w-0">
                      <Eye className="size-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" className="min-h-11 min-w-11 md:min-h-0 md:min-w-0">
                      <Download className="size-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: Table layout */}
          <div className="hidden rounded-lg border border-border md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Version</TableHead>
                  <TableHead>File Name</TableHead>
                  <TableHead>Uploaded</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>ATS Score</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {versionHistory.map((version) => (
                  <TableRow key={version.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">
                          {version.version}
                        </span>
                        {version.isCurrent && (
                          <Badge variant="default" className="text-[10px]">
                            Current
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <FileText className="size-4 shrink-0 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {version.fileName}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-xs text-muted-foreground">
                        {version.uploadedAt}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-xs text-muted-foreground">
                        {version.fileSize}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-sm font-medium ${getScoreColor(version.atsScore)}`}
                      >
                        {version.atsScore}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon-xs">
                          <Eye className="size-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon-xs">
                          <Download className="size-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Resume Viewer Dialog */}
      <Dialog open={viewerOpen} onOpenChange={setViewerOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Resume Preview</DialogTitle>
            <DialogDescription>
              {currentResume.fileName} · {currentResume.pages} pages ·{" "}
              {currentResume.fileSize}
            </DialogDescription>
          </DialogHeader>

          <div className="rounded-lg border border-border bg-muted/30 p-4 sm:p-6">
            <div className="mx-auto max-w-md space-y-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  Sarah Chen
                </h3>
                <p className="text-sm text-muted-foreground">
                  Senior Full Stack Engineer
                </p>
                <p className="text-xs text-muted-foreground">
                  San Francisco, CA · sarah.chen@email.com
                </p>
              </div>
              <div className="space-y-3 text-left">
                <div>
                  <h4 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Experience
                  </h4>
                  <div className="space-y-2">
                    <div className="rounded-md border border-border bg-background p-3">
                      <p className="text-sm font-medium text-foreground">
                        Senior Full Stack Engineer
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Cloudscale Inc. · Jan 2022 – Present
                      </p>
                    </div>
                    <div className="rounded-md border border-border bg-background p-3">
                      <p className="text-sm font-medium text-foreground">
                        Full Stack Engineer
                      </p>
                      <p className="text-xs text-muted-foreground">
                        DataVerse · Mar 2019 – Dec 2021
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Skills
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {currentResume.extractedSkills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Education
                  </h4>
                  <div className="rounded-md border border-border bg-background p-3">
                    <p className="text-sm font-medium text-foreground">
                      B.S. Computer Science
                    </p>
                    <p className="text-xs text-muted-foreground">
                      UC Berkeley · 2017
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" size="sm">
              <Download className="mr-1.5 size-3.5" />
              Download PDF
            </Button>
            <DialogClose render={<Button variant="outline" size="sm" />}>
              Close
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
