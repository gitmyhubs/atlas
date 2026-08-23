export const recruiterRoles = [
  { id: "lead", label: "Lead Recruiter" },
  { id: "senior", label: "Senior Recruiter" },
  { id: "recruiter", label: "Recruiter" },
  { id: "junior", label: "Junior Recruiter" },
]

export const departments = [
  { id: "engineering", label: "Engineering" },
  { id: "product", label: "Product" },
  { id: "design", label: "Design" },
  { id: "marketing", label: "Marketing" },
  { id: "sales", label: "Sales" },
  { id: "operations", label: "Operations" },
]

export const jobs = [
  { id: "j1", label: "Senior Frontend Developer", detail: "Engineering" },
  { id: "j2", label: "Backend Developer", detail: "Engineering" },
  { id: "j3", label: "Full Stack Developer", detail: "Engineering" },
  { id: "j4", label: "DevOps Engineer", detail: "Engineering" },
  { id: "j5", label: "Data Engineer", detail: "Data & Analytics" },
  { id: "j6", label: "Product Manager", detail: "Product" },
  { id: "j7", label: "UX Designer", detail: "Design" },
  { id: "j8", label: "Marketing Specialist", detail: "Marketing" },
]

export const availableJobs = [
  { id: "j1", title: "Senior Frontend Developer", department: "Engineering", type: "Full-time" },
  { id: "j2", title: "Backend Developer", department: "Engineering", type: "Full-time" },
  { id: "j3", title: "Full Stack Developer", department: "Engineering", type: "Full-time" },
  { id: "j4", title: "DevOps Engineer", department: "Engineering", type: "Contract" },
  { id: "j5", title: "Data Engineer", department: "Data & Analytics", type: "Full-time" },
  { id: "j6", title: "Product Manager", department: "Product", type: "Full-time" },
  { id: "j7", title: "UX Designer", department: "Design", type: "Full-time" },
  { id: "j8", title: "Marketing Specialist", department: "Marketing", type: "Part-time" },
  { id: "j9", title: "QA Engineer", department: "Engineering", type: "Full-time" },
  { id: "j10", title: "Technical Writer", department: "Engineering", type: "Contract" },
]

export const recruiterStatuses = [
  { id: "active", label: "Active" },
  { id: "pending", label: "Pending" },
  { id: "inactive", label: "Inactive" },
]

export const statusOptions = [
  { id: "active", label: "Active" },
  { id: "inactive", label: "Inactive" },
  { id: "pending", label: "Pending" },
]

export const roleBadgeColors: Record<string, string> = {
  "Lead Recruiter": "bg-primary/10 text-primary",
  "Senior Recruiter": "bg-violet-soft text-violet-deep",
  Recruiter: "bg-success/10 text-success",
  "Junior Recruiter": "bg-cyan-soft text-cyan-deep",
}

export const statusBadgeColors: Record<string, string> = {
  Active: "bg-success/10 text-success",
  Inactive: "bg-muted text-muted-foreground",
  Pending: "bg-warning/10 text-warning",
}

export const jobStatusColors: Record<string, string> = {
  Open: "bg-success/10 text-success",
  Closed: "bg-muted text-muted-foreground",
  "On Hold": "bg-warning/10 text-warning",
}

export const interviewStatusColors: Record<string, string> = {
  Scheduled: "bg-primary/10 text-primary",
  Completed: "bg-success/10 text-success",
  Cancelled: "bg-destructive/10 text-destructive",
}
