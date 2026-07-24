"use client";

import {
  Globe,
  MapPin,
  Users,
  Building2,
  ExternalLink,
  Pencil,
  Briefcase,
  Mail,
  Phone,
  Calendar,
  Target,
  Handshake,
  Eye,
  Heart,
  Star,
  GraduationCap,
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

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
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

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const company = {
  name: "TechCorp Solutions",
  initials: "TC",
  tagline: "Building the future of enterprise software",
  description:
    "TechCorp Solutions is a leading enterprise software company dedicated to building innovative solutions that empower businesses to operate more efficiently and scale with confidence. Founded in 2015, we've grown from a small startup to a global organization with over 500 employees across 12 countries. Our platform serves thousands of enterprises worldwide, helping them streamline operations, enhance collaboration, and drive digital transformation.",
  industry: "Enterprise Software",
  companySize: "501-1000",
  founded: "2015",
  website: "https://www.techcorp.com",
  headquarters: "San Francisco, CA",
  email: "careers@techcorp.com",
  phone: "+1 (415) 555-0100",
  logoUrl: null,
  coverUrl: null,
};

const socialLinks = {
  linkedin: "https://linkedin.com/company/techcorp-solutions",
  twitter: "https://twitter.com/techcorpsolutions",
  github: "https://github.com/techcorp-solutions",
  youtube: "https://youtube.com/@techcorp-solutions",
};

const offices = [
  {
    id: "1",
    city: "San Francisco",
    country: "United States",
    type: "Headquarters",
    employees: 250,
  },
  {
    id: "2",
    city: "London",
    country: "United Kingdom",
    type: "Regional Office",
    employees: 120,
  },
  {
    id: "3",
    city: "Singapore",
    country: "Singapore",
    type: "APAC Office",
    employees: 80,
  },
  {
    id: "4",
    city: "Berlin",
    country: "Germany",
    type: "Engineering Hub",
    employees: 60,
  },
];

const techStack = [
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "Go", category: "Backend" },
  { name: "PostgreSQL", category: "Backend" },
  { name: "Redis", category: "Backend" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "AWS", category: "DevOps" },
  { name: "Terraform", category: "DevOps" },
];

const perks = [
  {
    icon: Calendar,
    title: "Flexible Hours",
    description: "Work when you're most productive",
  },
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive medical, dental, vision",
  },
  {
    icon: GraduationCap,
    title: "Learning Budget",
    description: "$2,000/year for courses & conferences",
  },
  {
    icon: Globe,
    title: "Remote Friendly",
    description: "Work from anywhere policy",
  },
  {
    icon: Handshake,
    title: "Equity Package",
    description: "Stock options for all employees",
  },
  {
    icon: Star,
    title: "Paid Time Off",
    description: "Unlimited PTO with minimum 3 weeks",
  },
];

const hiringPreferences = {
  responseTime: "Within 48 hours",
  interviewProcess: "3-4 rounds",
  avgTimeToHire: "18 days",
  preferredChannels: ["Direct Apply", "Employee Referrals", "LinkedIn", "University Partnerships"],
  requiredSkills: ["Problem Solving", "Communication", "Team Collaboration"],
  niceToHave: ["Open Source Contributions", "Tech Blogging", "Public Speaking"],
};

const companyValues = [
  {
    title: "Innovation First",
    description:
      "We challenge the status quo and push boundaries to create solutions that truly matter.",
  },
  {
    title: "Transparency",
    description:
      "Open communication at every level. We share context so everyone can make informed decisions.",
  },
  {
    title: "Customer Obsession",
    description:
      "Every feature, every fix, every decision starts with our customers' needs.",
  },
  {
    title: "Growth Mindset",
    description:
      "We invest in our people and create an environment where continuous learning is the norm.",
  },
];

export default function CompanyProfilePage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="Organization Profile"
        description="Manage your company's public profile and information."
        action={
          <Button>
            <Pencil className="mr-1.5 size-3.5" />
            Edit Profile
          </Button>
        }
      />

      {/* Cover Banner & Logo */}
      <Card className="overflow-hidden">
        <div className="relative">
          <div className="h-32 bg-linear-to-r from-primary/20 via-primary/10 to-muted sm:h-40 md:h-48" />
          <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
        </div>
        <CardContent className="relative -mt-10 sm:-mt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <Avatar
              size="lg"
              className="size-20 ring-4 ring-card sm:size-24"
            >
              <AvatarFallback className="text-xl font-bold sm:text-2xl">
                {company.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 pb-1">
              <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {company.name}
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                {company.tagline}
              </p>
            </div>
            <div className="flex items-center gap-2 pb-1">
              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-9"
                >
                  <LinkedinIcon className="size-3.5 sm:size-4" />
                </a>
              )}
              {socialLinks.twitter && (
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-9"
                >
                  <TwitterIcon className="size-3.5 sm:size-4" />
                </a>
              )}
              {socialLinks.github && (
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-9"
                >
                  <GithubIcon className="size-3.5 sm:size-4" />
                </a>
              )}
              {socialLinks.youtube && (
                <a
                  href={socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-9"
                >
                  <YoutubeIcon className="size-3.5 sm:size-4" />
                </a>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Company Info Grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* About Company - spans 2 cols */}
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>About {company.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {company.description}
              </p>
            </CardContent>
          </Card>

          {/* Company Values */}
          <Card>
            <CardHeader>
              <CardTitle>Our Values</CardTitle>
              <CardDescription>
                The principles that guide everything we do.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {companyValues.map((value) => (
                  <div
                    key={value.title}
                    className="rounded-lg border border-border p-3 sm:p-4"
                  >
                    <h4 className="text-sm font-medium text-foreground">
                      {value.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Company Details Sidebar */}
        <div className="space-y-4">
          {/* Quick Info */}
          <Card>
            <CardHeader>
              <CardTitle>Company Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Briefcase className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Industry</p>
                  <p className="text-sm font-medium text-foreground">
                    {company.industry}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Company Size</p>
                  <p className="text-sm font-medium text-foreground">
                    {company.companySize} employees
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Founded</p>
                  <p className="text-sm font-medium text-foreground">
                    {company.founded}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Headquarters</p>
                  <p className="text-sm font-medium text-foreground">
                    {company.headquarters}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Globe className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Website</p>
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    {company.website.replace("https://", "")}
                    <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Mail className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Contact Email</p>
                  <p className="text-sm font-medium text-foreground">
                    {company.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Phone className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium text-foreground">
                    {company.phone}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tech Stack */}
          <Card>
            <CardHeader>
              <CardTitle>Tech Stack</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["Frontend", "Backend", "DevOps"].map((category) => (
                  <div key={category}>
                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                      {category}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {techStack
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
        </div>
      </div>

      {/* Hiring Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Hiring Preferences</CardTitle>
          <CardDescription>
            How your organization approaches the hiring process.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-border p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                  <Target className="size-3.5 text-primary" />
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  Avg. Response Time
                </p>
              </div>
              <p className="mt-2 text-sm font-semibold text-foreground">
                {hiringPreferences.responseTime}
              </p>
            </div>

            <div className="rounded-lg border border-border p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                  <Calendar className="size-3.5 text-primary" />
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  Interview Process
                </p>
              </div>
              <p className="mt-2 text-sm font-semibold text-foreground">
                {hiringPreferences.interviewProcess}
              </p>
            </div>

            <div className="rounded-lg border border-border p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                  <Eye className="size-3.5 text-primary" />
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  Avg. Time to Hire
                </p>
              </div>
              <p className="mt-2 text-sm font-semibold text-foreground">
                {hiringPreferences.avgTimeToHire}
              </p>
            </div>

            <div className="rounded-lg border border-border p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                  <Handshake className="size-3.5 text-primary" />
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  Preferred Channels
                </p>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {hiringPreferences.preferredChannels.map((channel) => (
                  <Badge key={channel} variant="outline" className="text-xs">
                    {channel}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                Required Skills
              </p>
              <div className="flex flex-wrap gap-1.5">
                {hiringPreferences.requiredSkills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                Nice to Have
              </p>
              <div className="flex flex-wrap gap-1.5">
                {hiringPreferences.niceToHave.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Perks & Benefits */}
      <Card>
        <CardHeader>
          <CardTitle>Perks & Benefits</CardTitle>
          <CardDescription>
            What we offer to our team members.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="flex items-start gap-3 rounded-lg border border-border p-3 sm:p-4"
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="size-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      {perk.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {perk.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Global Offices */}
      <Card>
        <CardHeader>
          <CardTitle>Global Offices</CardTitle>
          <CardDescription>
            Our presence across {offices.length} locations worldwide.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((office) => (
              <div
                key={office.id}
                className="rounded-lg border border-border p-3 sm:p-4"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-primary" />
                  <h4 className="text-sm font-medium text-foreground">
                    {office.city}
                  </h4>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {office.country}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {office.type}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {office.employees} people
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
