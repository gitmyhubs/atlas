"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerBody,
} from "@/components/ui/drawer"
import { Timeline } from "@/components/dashboard/widgets/timeline"
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  Clock,
  Building2,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface RecruiterJob {
  id: string
  title: string
  department: string
  applicants: number
  status: "Open" | "Closed" | "On Hold"
}

interface RecruiterCandidate {
  id: string
  name: string
  initials: string
  role: string
  stage: string
}

interface RecruiterInterview {
  id: string
  candidateName: string
  candidateInitials: string
  position: string
  date: string
  time: string
  type: "Phone Screen" | "Technical" | "Behavioral" | "Final Round"
  status: "Scheduled" | "Completed" | "Cancelled"
}

interface RecruiterActivity {
  id: string
  title: string
  description: string
  timestamp: string
  status: "completed" | "pending" | "active"
}

interface RecruiterDetails {
  id: string
  name: string
  email: string
  phone: string
  location: string
  role: string
  department: string
  status: "Active" | "Inactive" | "Pending"
  joinedDate: string
  lastActive: string
  initials: string
  assignedJobs: RecruiterJob[]
  activeCandidates: RecruiterCandidate[]
  scheduledInterviews: RecruiterInterview[]
  recentActivity: RecruiterActivity[]
}

const roleBadgeColors: Record<string, string> = {
  "Lead Recruiter": "bg-primary/10 text-primary",
  "Senior Recruiter": "bg-violet-soft text-violet-deep",
  Recruiter: "bg-success/10 text-success",
  "Junior Recruiter": "bg-cyan-soft text-cyan-deep",
}

const statusBadgeColors: Record<string, string> = {
  Active: "bg-success/10 text-success",
  Inactive: "bg-muted text-muted-foreground",
  Pending: "bg-warning/10 text-warning",
}

const jobStatusColors: Record<string, string> = {
  Open: "bg-success/10 text-success",
  Closed: "bg-muted text-muted-foreground",
  "On Hold": "bg-warning/10 text-warning",
}

const interviewStatusColors: Record<string, string> = {
  Scheduled: "bg-primary/10 text-primary",
  Completed: "bg-success/10 text-success",
  Cancelled: "bg-destructive/10 text-destructive",
}

const mockRecruiter: RecruiterDetails = {
  id: "1",
  name: "Jane Smith",
  email: "jane.smith@atlas.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  role: "Lead Recruiter",
  department: "People & Culture",
  status: "Active",
  joinedDate: "Jan 15, 2023",
  lastActive: "2 hours ago",
  initials: "JS",
  assignedJobs: [
    {
      id: "1",
      title: "Senior Frontend Engineer",
      department: "Engineering",
      applicants: 24,
      status: "Open",
    },
    {
      id: "2",
      title: "Product Designer",
      department: "Design",
      applicants: 18,
      status: "Open",
    },
    {
      id: "3",
      title: "Backend Engineer",
      department: "Engineering",
      applicants: 31,
      status: "Open",
    },
    {
      id: "4",
      title: "DevOps Engineer",
      department: "Engineering",
      applicants: 12,
      status: "On Hold",
    },
    {
      id: "5",
      title: "Marketing Manager",
      department: "Marketing",
      applicants: 0,
      status: "Closed",
    },
  ],
  activeCandidates: [
    {
      id: "1",
      name: "Alex Johnson",
      initials: "AJ",
      role: "Senior Frontend Engineer",
      stage: "Technical Interview",
    },
    {
      id: "2",
      name: "Maria Garcia",
      initials: "MG",
      role: "Product Designer",
      stage: "Portfolio Review",
    },
    {
      id: "3",
      name: "James Wilson",
      initials: "JW",
      role: "Backend Engineer",
      stage: "Final Round",
    },
    {
      id: "4",
      name: "Sarah Kim",
      initials: "SK",
      role: "Senior Frontend Engineer",
      stage: "Phone Screen",
    },
    {
      id: "5",
      name: "David Brown",
      initials: "DB",
      role: "Backend Engineer",
      stage: "Offer Stage",
    },
  ],
  scheduledInterviews: [
    {
      id: "1",
      candidateName: "Alex Johnson",
      candidateInitials: "AJ",
      position: "Senior Frontend Engineer",
      date: "Aug 5, 2026",
      time: "10:00 AM",
      type: "Technical",
      status: "Scheduled",
    },
    {
      id: "2",
      candidateName: "Maria Garcia",
      candidateInitials: "MG",
      position: "Product Designer",
      date: "Aug 6, 2026",
      time: "2:00 PM",
      type: "Behavioral",
      status: "Scheduled",
    },
    {
      id: "3",
      candidateName: "James Wilson",
      candidateInitials: "JW",
      position: "Backend Engineer",
      date: "Aug 7, 2026",
      time: "11:00 AM",
      type: "Final Round",
      status: "Scheduled",
    },
    {
      id: "4",
      candidateName: "Emily Davis",
      candidateInitials: "ED",
      position: "DevOps Engineer",
      date: "Aug 8, 2026",
      time: "3:00 PM",
      type: "Phone Screen",
      status: "Scheduled",
    },
  ],
  recentActivity: [
    {
      id: "1",
      title: "Moved Alex Johnson to Technical Interview",
      description: "Senior Frontend Engineer position",
      timestamp: "2 hours ago",
      status: "completed",
    },
    {
      id: "2",
      title: "Scheduled interview with Maria Garcia",
      description: "Product Designer position",
      timestamp: "5 hours ago",
      status: "completed",
    },
    {
      id: "3",
      title: "Sent offer to David Brown",
      description: "Backend Engineer position",
      timestamp: "1 day ago",
      status: "completed",
    },
    {
      id: "4",
      title: "Phone screen with Sarah Kim",
      description: "Senior Frontend Engineer position",
      timestamp: "2 days ago",
      status: "completed",
    },
    {
      id: "5",
      title: "Review portfolio for Maria Garcia",
      description: "Pending review",
      timestamp: "3 days ago",
      status: "pending",
    },
  ],
}

interface RecruiterDetailsDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  recruiterId?: string
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground truncate">{value}</p>
      </div>
    </div>
  )
}

export function RecruiterDetailsDrawer({
  open,
  onOpenChange,
}: RecruiterDetailsDrawerProps) {
  const recruiter = mockRecruiter

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerHeader>
          <div className="flex items-center gap-3">
            <Avatar size="lg">
              <AvatarFallback>{recruiter.initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <DrawerTitle>{recruiter.name}</DrawerTitle>
              <DrawerDescription className="flex items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
                    roleBadgeColors[recruiter.role]
                  )}
                >
                  {recruiter.role}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
                    statusBadgeColors[recruiter.status]
                  )}
                >
                  {recruiter.status}
                </span>
              </DrawerDescription>
            </div>
          </div>
        </DrawerHeader>

        <DrawerBody className="space-y-4">
          {/* Recruiter Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Recruiter Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <InfoRow icon={Briefcase} label="Role" value={recruiter.role} />
              <InfoRow
                icon={Building2}
                label="Department"
                value={recruiter.department}
              />
              <InfoRow
                icon={Calendar}
                label="Joined"
                value={recruiter.joinedDate}
              />
              <InfoRow
                icon={Clock}
                label="Last Active"
                value={recruiter.lastActive}
              />
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <InfoRow icon={Mail} label="Email" value={recruiter.email} />
              <InfoRow icon={Phone} label="Phone" value={recruiter.phone} />
              <InfoRow icon={MapPin} label="Location" value={recruiter.location} />
            </CardContent>
          </Card>

          {/* Assigned Jobs */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium">
                Assigned Jobs
              </CardTitle>
              <Badge variant="secondary">
                {recruiter.assignedJobs.length} jobs
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recruiter.assignedJobs.map((job) => (
                  <div
                    key={job.id}
                    className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-muted/30"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {job.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {job.department} &middot; {job.applicants} applicants
                      </p>
                    </div>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
                        jobStatusColors[job.status]
                      )}
                    >
                      {job.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Candidates */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium">
                Active Candidates
              </CardTitle>
              <Badge variant="secondary">
                {recruiter.activeCandidates.length} candidates
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recruiter.activeCandidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="flex items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/30"
                  >
                    <Avatar size="sm">
                      <AvatarFallback>{candidate.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">
                        {candidate.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {candidate.role}
                      </p>
                    </div>
                    <Badge variant="outline" className="shrink-0">
                      {candidate.stage}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Scheduled Interviews */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium">
                Scheduled Interviews
              </CardTitle>
              <Badge variant="secondary">
                {recruiter.scheduledInterviews.length} upcoming
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recruiter.scheduledInterviews.map((interview) => (
                  <div
                    key={interview.id}
                    className="flex items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/30"
                  >
                    <Avatar size="sm">
                      <AvatarFallback>
                        {interview.candidateInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">
                        {interview.candidateName}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {interview.position} &middot; {interview.type}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {interview.date} at {interview.time}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
                        interviewStatusColors[interview.status]
                      )}
                    >
                      {interview.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Timeline
            title="Recent Activity"
            items={recruiter.recentActivity}
          />
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
}
