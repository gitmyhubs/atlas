"use client";

import {
  Download,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Calendar,
  ExternalLink,
  Link as LinkIcon,
  Globe,
  Github,
  FileText,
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const resume = {
  name: "Sarah Chen",
  title: "Senior Full Stack Engineer",
  email: "sarah.chen@email.com",
  phone: "+1 (415) 555-0142",
  location: "San Francisco, CA",
  initials: "SC",
  summary:
    "Experienced full stack engineer with 7+ years building scalable web applications. Proficient in React, TypeScript, Node.js, and cloud infrastructure. Led cross-functional teams delivering products used by millions. Passionate about developer experience, performance optimization, and accessible design.",
  skills: [
    { name: "React", level: "Expert" },
    { name: "TypeScript", level: "Expert" },
    { name: "Next.js", level: "Expert" },
    { name: "Node.js", level: "Expert" },
    { name: "PostgreSQL", level: "Advanced" },
    { name: "GraphQL", level: "Advanced" },
    { name: "Docker", level: "Advanced" },
    { name: "AWS", level: "Advanced" },
    { name: "Python", level: "Intermediate" },
    { name: "Redis", level: "Intermediate" },
    { name: "Terraform", level: "Intermediate" },
    { name: "Kubernetes", level: "Intermediate" },
  ],
  experience: [
    {
      role: "Senior Full Stack Engineer",
      company: "Cloudscale Inc.",
      duration: "Jan 2022 – Present",
      description:
        "Architected and built a multi-tenant SaaS platform serving 50K+ users. Led migration from monolith to microservices, reducing deployment time by 80%. Designed real-time collaboration features using WebSockets and CRDTs.",
    },
    {
      role: "Full Stack Engineer",
      company: "DataVerse",
      duration: "Mar 2019 – Dec 2021",
      description:
        "Built data visualization dashboards processing 10M+ events daily. Optimized GraphQL queries reducing p95 latency by 60%. Mentored 4 junior engineers through structured code reviews and pair programming.",
    },
    {
      role: "Frontend Developer",
      company: "WebStudio",
      duration: "Jun 2017 – Feb 2019",
      description:
        "Developed responsive web applications for 15+ clients. Introduced component library and design system, cutting development time by 40%. Achieved 95+ Lighthouse scores across all projects.",
    },
  ],
  education: [
    {
      degree: "M.S. Computer Science",
      school: "Stanford University",
      year: "2015 – 2017",
      details: "Specialization in Distributed Systems. GPA: 3.9/4.0",
    },
    {
      degree: "B.S. Computer Science",
      school: "UC Berkeley",
      year: "2011 – 2015",
      details: "Dean's List. Minor in Mathematics.",
    },
  ],
  portfolioLinks: [
    { label: "GitHub", url: "https://github.com/sarahchen", icon: Github },
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/sarahchen",
      icon: Globe,
    },
    {
      label: "Personal Website",
      url: "https://sarahchen.dev",
      icon: Globe,
    },
    {
      label: "Medium Blog",
      url: "https://medium.com/@sarahchen",
      icon: Globe,
    },
  ],
  fileName: "sarah_chen_resume_v3.pdf",
  fileSize: "287 KB",
  pages: 2,
  lastUpdated: "July 2026",
};

function getLevelVariant(
  level: string
): "default" | "secondary" | "outline" {
  if (level === "Expert") return "default";
  if (level === "Advanced") return "secondary";
  return "outline";
}

export default function ResumePreviewPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="Resume Preview"
        description={`${resume.name} · ${resume.title}`}
        action={
          <Button variant="outline" size="sm">
            <Download className="mr-1.5 size-3.5" />
            Download Resume
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-7">
        <div className="space-y-4 lg:col-span-5">
          {/* Candidate Information */}
          <Card>
            <CardHeader>
              <CardTitle>Candidate Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                <Avatar className="size-16 sm:size-20">
                  <AvatarFallback className="text-xl">
                    {resume.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1 space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {resume.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {resume.title}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="size-4 shrink-0" />
                      <span className="truncate">{resume.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="size-4 shrink-0" />
                      <span>{resume.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="size-4 shrink-0" />
                      <span>{resume.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="size-4 shrink-0" />
                      <span>Updated {resume.lastUpdated}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
                    <FileText className="size-4 shrink-0 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {resume.fileName} · {resume.fileSize} · {resume.pages}{" "}
                      {resume.pages === 1 ? "page" : "pages"}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resume Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Resume Preview</CardTitle>
              <CardDescription>
                Professional summary extracted from resume.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {resume.summary}
              </p>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
              <CardDescription>
                Technical skills and proficiency levels.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {resume.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between rounded-lg border border-border p-3"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {skill.name}
                    </span>
                    <Badge
                      variant={getLevelVariant(skill.level)}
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
              <CardDescription>
                Professional work history and achievements.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {resume.experience.map((exp, index) => (
                  <div
                    key={index}
                    className="relative flex items-start gap-3 pb-6 last:pb-0"
                  >
                    {index < resume.experience.length - 1 && (
                      <div className="absolute left-2.75 top-5 h-full w-px bg-border" />
                    )}
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Briefcase className="size-3 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm font-medium text-foreground">
                          {exp.role}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {exp.duration}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-primary">
                        {exp.company}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {exp.description}
                      </p>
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
              <CardDescription>
                Academic background and qualifications.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {resume.education.map((edu, index) => (
                  <div
                    key={index}
                    className="relative flex items-start gap-3 pb-6 last:pb-0"
                  >
                    {index < resume.education.length - 1 && (
                      <div className="absolute left-2.75 top-5 h-full w-px bg-border" />
                    )}
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <GraduationCap className="size-3 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm font-medium text-foreground">
                          {edu.degree}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {edu.year}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-primary">
                        {edu.school}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {edu.details}
                      </p>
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
              <CardDescription>
                External profiles, portfolio, and blog.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {resume.portfolioLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-accent"
                    >
                      <Icon className="size-4 shrink-0 text-muted-foreground" />
                      <span className="font-medium">{link.label}</span>
                      <ExternalLink className="size-3.5 text-muted-foreground" />
                    </a>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Briefcase className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Experience</p>
                  <p className="text-sm font-medium text-foreground">
                    {resume.experience.length} positions
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <GraduationCap className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Education</p>
                  <p className="text-sm font-medium text-foreground">
                    {resume.education.length} degrees
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Skills</p>
                  <p className="text-sm font-medium text-foreground">
                    {resume.skills.length} listed
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <LinkIcon className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Portfolio</p>
                  <p className="text-sm font-medium text-foreground">
                    {resume.portfolioLinks.length} links
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-2">
            <Button variant="default" size="sm" className="w-full">
              <Download className="mr-1.5 size-3.5" />
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
