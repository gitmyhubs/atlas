"use client";

import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Upload,
  FileText,
  ExternalLink,
  Globe,
  Pencil,
  CheckCircle,
  Building2,
  Clock,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const profile = {
  name: "Sarah Chen",
  initials: "SC",
  email: "sarah.chen@email.com",
  phone: "+1 (415) 555-0142",
  location: "San Francisco, CA",
  dateOfBirth: "March 15, 1992",
  headline: "Senior Full Stack Engineer",
  summary:
    "Passionate full stack engineer with 7+ years of experience building scalable web applications. Specialized in React ecosystems and Node.js microservices. I enjoy solving complex technical challenges and mentoring junior developers. Currently seeking a senior engineering role at a mission-driven company where I can make a meaningful impact.",
  avatarUrl: null,
};

const skills = [
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Vue.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "Go", category: "Backend" },
  { name: "PostgreSQL", category: "Backend" },
  { name: "Redis", category: "Backend" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "DevOps" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "CI/CD", category: "DevOps" },
];

const experiences = [
  {
    id: "1",
    title: "Senior Full Stack Engineer",
    company: "Cloudscale Inc.",
    location: "San Francisco, CA",
    startDate: "Jan 2022",
    endDate: "Present",
    description:
      "Leading a team of 5 engineers building a real-time data pipeline platform. Architected a microservices migration reducing API latency by 40%. Implemented CI/CD pipelines and infrastructure-as-code using Terraform.",
    technologies: ["React", "TypeScript", "Go", "Kubernetes", "AWS"],
  },
  {
    id: "2",
    title: "Full Stack Engineer",
    company: "DataVerse",
    location: "Remote",
    startDate: "Mar 2019",
    endDate: "Dec 2021",
    description:
      "Built and maintained a SaaS analytics dashboard serving 10k+ daily active users. Designed and implemented a real-time WebSocket system for live data streaming. Reduced frontend bundle size by 35% through code splitting and lazy loading.",
    technologies: ["React", "Node.js", "PostgreSQL", "Redis", "Docker"],
  },
  {
    id: "3",
    title: "Junior Software Engineer",
    company: "WebForge Studios",
    location: "Austin, TX",
    startDate: "Jun 2017",
    endDate: "Feb 2019",
    description:
      "Developed responsive web applications for e-commerce clients. Collaborated with designers to implement pixel-perfect UI components. Wrote comprehensive unit and integration tests achieving 90% code coverage.",
    technologies: ["Vue.js", "JavaScript", "Node.js", "MongoDB"],
  },
];

const education = [
  {
    id: "1",
    degree: "B.S. Computer Science",
    school: "University of California, Berkeley",
    location: "Berkeley, CA",
    graduationYear: "2017",
    gpa: "3.8",
    highlights: ["Dean's List", "ACM Club President", "Teaching Assistant for CS 61B"],
  },
];

const certifications = [
  {
    id: "1",
    name: "AWS Solutions Architect - Associate",
    issuer: "Amazon Web Services",
    date: "Aug 2023",
    credentialId: "AWS-SAA-2023-XXXXX",
  },
  {
    id: "2",
    name: "Google Cloud Professional Cloud Developer",
    issuer: "Google Cloud",
    date: "May 2022",
    credentialId: "GCP-PCD-2022-XXXXX",
  },
  {
    id: "3",
    name: "Certified Kubernetes Application Developer (CKAD)",
    issuer: "The Linux Foundation",
    date: "Nov 2021",
    credentialId: "CKAD-2021-XXXXX",
  },
];

const resume = {
  fileName: "sarah_chen_resume.pdf",
  uploadDate: "2 days ago",
  fileSize: "312 KB",
  analyzed: true,
};

const links = {
  github: "https://github.com/sarahchen",
  linkedin: "https://linkedin.com/in/sarahchen",
  portfolio: "https://sarahchen.dev",
};

export default function CandidateProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Manage your professional profile and information."
        action={
          <Button>
            <Pencil className="mr-1.5 size-3.5" />
            Edit Profile
          </Button>
        }
      />

      {/* Profile Header */}
      <Card>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Avatar size="lg" className="size-16 sm:size-20">
              <AvatarFallback className="text-xl sm:text-2xl">{profile.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {profile.name}
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">{profile.headline}</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground sm:gap-x-4 sm:text-sm">
                <span className="flex items-center gap-1">
                  <Mail className="size-3 sm:size-3.5" />
                  {profile.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="size-3 sm:size-3.5" />
                  {profile.phone}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="size-3 sm:size-3.5" />
                  {profile.location}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {links.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-8 sm:size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <GithubIcon className="size-3.5 sm:size-4" />
                </a>
              )}
              {links.linkedin && (
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-8 sm:size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <LinkedinIcon className="size-3.5 sm:size-4" />
                </a>
              )}
              {links.portfolio && (
                <a
                  href={links.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-8 sm:size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Globe className="size-3.5 sm:size-4" />
                </a>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Professional Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Professional Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-muted-foreground">{profile.summary}</p>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader>
          <CardTitle>Skills</CardTitle>
          <CardDescription>Your technical expertise and competencies.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {["Frontend", "Backend", "DevOps"].map((category) => (
              <div key={category}>
                <p className="mb-2 text-xs font-medium text-muted-foreground">{category}</p>
                <div className="flex flex-wrap gap-1.5">
                  {skills
                    .filter((s) => s.category === category)
                    .map((skill) => (
                      <Badge key={skill.name} variant="secondary">
                        {skill.name}
                      </Badge>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Experience */}
      <Card>
        <CardHeader>
          <CardTitle>Experience</CardTitle>
          <CardDescription>Your professional work history.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={exp.id}>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 sm:size-9">
                      <Briefcase className="size-3.5 text-primary sm:size-4" />
                    </div>
                    {index < experiences.length - 1 && (
                      <div className="mt-2 w-px flex-1 bg-border" />
                    )}
                  </div>
                  <div className="flex-1 space-y-2 pb-4 sm:pb-6">
                    <div>
                      <h3 className="text-sm font-medium text-foreground">{exp.title}</h3>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Building2 className="size-3" />
                          {exp.company}
                        </span>
                        <span>·</span>
                        <span>{exp.location}</span>
                      </div>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="size-3" />
                        {exp.startDate} — {exp.endDate}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">{exp.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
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
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="flex gap-4">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 sm:size-9">
                  <GraduationCap className="size-3.5 text-primary sm:size-4" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-foreground">{edu.degree}</h3>
                  <p className="text-sm text-muted-foreground">{edu.school}</p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground sm:gap-x-3">
                    <span>{edu.location}</span>
                    <span>·</span>
                    <span>Graduated {edu.graduationYear}</span>
                    <span>·</span>
                    <span>GPA: {edu.gpa}</span>
                  </div>
                  {edu.highlights.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {edu.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CheckCircle className="size-3 shrink-0 text-success" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Certifications */}
      <Card>
        <CardHeader>
          <CardTitle>Certifications</CardTitle>
          <CardDescription>Professional certifications and credentials.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex gap-4">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 sm:size-9">
                  <Award className="size-3.5 text-primary sm:size-4" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-medium text-foreground">{cert.name}</h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                    <span>{cert.date}</span>
                    <span>·</span>
                    <span className="font-mono break-all">{cert.credentialId}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Resume Upload & Portfolio Links row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Resume Upload */}
        <Card>
          <CardHeader>
            <CardTitle>Resume</CardTitle>
            <CardDescription>Upload and manage your resume.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 rounded-lg border border-border p-3 sm:gap-4 sm:p-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="size-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">{resume.fileName}</p>
                <p className="text-xs text-muted-foreground">
                  Uploaded {resume.uploadDate} · {resume.fileSize}
                </p>
              </div>
              <Button variant="outline" size="sm">
                View
              </Button>
            </div>

            {resume.analyzed && (
              <div className="flex items-center gap-2">
                <CheckCircle className="size-4 text-success" />
                <span className="text-sm text-foreground">AI analysis completed</span>
              </div>
            )}

            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-4 text-center sm:p-6">
              <Upload className="mb-2 size-6 text-muted-foreground" />
              <p className="mb-0.5 text-sm font-medium text-foreground">
                Drag and drop your resume here
              </p>
              <p className="mb-3 text-xs text-muted-foreground">
                PDF, DOC, or DOCX (max 5MB)
              </p>
              <Button variant="outline" size="sm">
                Choose File
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Portfolio Links */}
        <Card>
          <CardHeader>
            <CardTitle>Portfolio Links</CardTitle>
            <CardDescription>Share your online presence and work.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-foreground/5">
                  <GithubIcon className="size-4 text-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-muted-foreground">GitHub</p>
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-foreground hover:underline"
                  >
                    {links.github.replace("https://", "")}
                    <ExternalLink className="size-3 text-muted-foreground" />
                  </a>
                </div>
                <Button variant="ghost" size="icon-sm">
                  <Pencil className="size-3.5" />
                </Button>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-foreground/5">
                  <LinkedinIcon className="size-4 text-[#0a66c2]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-muted-foreground">LinkedIn</p>
                  <a
                    href={links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-foreground hover:underline"
                  >
                    {links.linkedin.replace("https://", "")}
                    <ExternalLink className="size-3 text-muted-foreground" />
                  </a>
                </div>
                <Button variant="ghost" size="icon-sm">
                  <Pencil className="size-3.5" />
                </Button>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-foreground/5">
                  <Globe className="size-4 text-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-muted-foreground">Portfolio</p>
                  <a
                    href={links.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-foreground hover:underline"
                  >
                    {links.portfolio.replace("https://", "")}
                    <ExternalLink className="size-3 text-muted-foreground" />
                  </a>
                </div>
                <Button variant="ghost" size="icon-sm">
                  <Pencil className="size-3.5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
