"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { SearchInput } from "@/components/ui/search-input";
import { Filters, type FilterOption } from "@/components/ui/filters";
import { ActionMenu } from "@/components/ui/action-menu";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { PostJobModal, type JobFormData } from "@/components/post-job-modal";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";
import { Briefcase, ChevronDown, Eye, Pencil, Copy, Archive, Search, SlidersHorizontal, Trash2, MapPin, Users, Clock, CalendarDays } from "lucide-react";

interface Job {
  id: string;
  title: string;
  department: string;
  employmentType: string;
  experience: string;
  location: string;
  applicants: number;
  status: "Draft" | "Active" | "Closed" | "Archived";
  postedDate: string;
  closingDate: string;
  description?: string;
}

const departments = ["Engineering", "Product", "Design", "Marketing", "Data", "Operations", "Sales", "Human Resources"];

const initialJobs: Job[] = [
  { id: "1", title: "Senior Frontend Engineer", department: "Engineering", employmentType: "Full-time", experience: "Senior", location: "San Francisco, CA", applicants: 24, status: "Active", postedDate: "Jul 1, 2026", closingDate: "Aug 1, 2026", description: "We are looking for a Senior Frontend Engineer to lead our web application development team. You will work with React, TypeScript, and Next.js to build world-class user interfaces." },
  { id: "2", title: "Product Manager", department: "Product", employmentType: "Full-time", experience: "Senior", location: "New York, NY", applicants: 18, status: "Active", postedDate: "Jun 28, 2026", closingDate: "Jul 28, 2026", description: "Seeking an experienced Product Manager to define product strategy, prioritize features, and drive execution across cross-functional teams." },
  { id: "3", title: "DevOps Engineer", department: "Engineering", employmentType: "Full-time", experience: "Mid", location: "Austin, TX", applicants: 12, status: "Active", postedDate: "Jun 25, 2026", closingDate: "Jul 25, 2026", description: "Join our infrastructure team to build and maintain CI/CD pipelines, manage cloud infrastructure, and ensure system reliability." },
  { id: "4", title: "UX Designer", department: "Design", employmentType: "Contract", experience: "Mid", location: "Remote", applicants: 32, status: "Active", postedDate: "Jun 20, 2026", closingDate: "Jul 20, 2026", description: "Design intuitive and accessible user experiences for our platform. Proficiency in Figma and user research methodologies required." },
  { id: "5", title: "Backend Developer", department: "Engineering", employmentType: "Full-time", experience: "Senior", location: "Seattle, WA", applicants: 8, status: "Closed", postedDate: "May 1, 2026", closingDate: "Jun 1, 2026", description: "Build scalable backend services using Node.js, TypeScript, and PostgreSQL. Experience with microservices architecture is a plus." },
  { id: "6", title: "Data Analyst", department: "Data", employmentType: "Part-time", experience: "Entry", location: "Remote", applicants: 0, status: "Draft", postedDate: "Jul 15, 2026", closingDate: "Aug 15, 2026", description: "Analyze business data to generate actionable insights. Proficiency in SQL, Excel, and data visualization tools required." },
  { id: "7", title: "Lead iOS Developer", department: "Engineering", employmentType: "Full-time", experience: "Lead", location: "San Francisco, CA", applicants: 15, status: "Active", postedDate: "Jul 10, 2026", closingDate: "Aug 10, 2026", description: "Lead the development of our iOS application using Swift and SwiftUI. You will mentor junior developers and drive architectural decisions." },
  { id: "8", title: "Marketing Manager", department: "Marketing", employmentType: "Full-time", experience: "Senior", location: "Chicago, IL", applicants: 9, status: "Archived", postedDate: "Apr 1, 2026", closingDate: "May 1, 2026", description: "Develop and execute marketing strategies to drive brand awareness and lead generation across multiple channels." },
  { id: "9", title: "Junior React Developer", department: "Engineering", employmentType: "Full-time", experience: "Entry", location: "Denver, CO", applicants: 45, status: "Active", postedDate: "Jul 12, 2026", closingDate: "Aug 12, 2026", description: "Join our frontend team to build and maintain React components. Ideal for developers looking to grow their skills in a supportive environment." },
  { id: "10", title: "Content Writer", department: "Marketing", employmentType: "Freelance", experience: "Mid", location: "Remote", applicants: 22, status: "Active", postedDate: "Jul 14, 2026", closingDate: "Aug 14, 2026", description: "Create engaging blog posts, case studies, and documentation. Strong writing portfolio and experience with technical topics required." },
  { id: "11", title: "QA Engineer", department: "Engineering", employmentType: "Contract", experience: "Mid", location: "Boston, MA", applicants: 7, status: "Draft", postedDate: "Jul 18, 2026", closingDate: "Aug 18, 2026", description: "Develop and execute test plans, write automated tests, and ensure product quality across web and mobile platforms." },
  { id: "12", title: "Data Engineer", department: "Data", employmentType: "Full-time", experience: "Senior", location: "San Francisco, CA", applicants: 11, status: "Active", postedDate: "Jul 5, 2026", closingDate: "Aug 5, 2026", description: "Design and build data pipelines to support analytics and machine learning workflows. Experience with Spark, Airflow, and cloud platforms required." },
  { id: "13", title: "Graphic Designer", department: "Design", employmentType: "Part-time", experience: "Mid", location: "Los Angeles, CA", applicants: 28, status: "Closed", postedDate: "May 15, 2026", closingDate: "Jun 15, 2026", description: "Create visual assets for digital and print media. Proficiency in Adobe Creative Suite and a strong design portfolio required." },
  { id: "14", title: "Technical Writer", department: "Product", employmentType: "Contract", experience: "Entry", location: "Remote", applicants: 16, status: "Active", postedDate: "Jul 8, 2026", closingDate: "Aug 8, 2026", description: "Document APIs, SDKs, and product features. You will work closely with engineering teams to produce clear and concise technical documentation." },
  { id: "15", title: "Security Engineer", department: "Engineering", employmentType: "Full-time", experience: "Senior", location: "Washington, DC", applicants: 5, status: "Archived", postedDate: "Mar 10, 2026", closingDate: "Apr 10, 2026", description: "Protect our infrastructure and user data through security assessments, penetration testing, and implementation of security best practices." },
  { id: "16", title: "ML Engineer", department: "Engineering", employmentType: "Full-time", experience: "Senior", location: "San Francisco, CA", applicants: 19, status: "Active", postedDate: "Jul 3, 2026", closingDate: "Aug 3, 2026", description: "Build and deploy machine learning models at scale. Experience with PyTorch, TensorFlow, and MLOps practices required." },
  { id: "17", title: "Customer Success Manager", department: "Operations", employmentType: "Full-time", experience: "Mid", location: "Remote", applicants: 13, status: "Active", postedDate: "Jul 7, 2026", closingDate: "Aug 7, 2026", description: "Drive customer retention and satisfaction through proactive engagement, onboarding, and relationship management." },
  { id: "18", title: "Sales Representative", department: "Sales", employmentType: "Full-time", experience: "Entry", location: "Miami, FL", applicants: 31, status: "Draft", postedDate: "Jul 20, 2026", closingDate: "Aug 20, 2026", description: "Generate leads, conduct product demonstrations, and close deals. Prior SaaS sales experience is a plus but not required." },
  { id: "19", title: "HR Coordinator", department: "Human Resources", employmentType: "Part-time", experience: "Entry", location: "New York, NY", applicants: 20, status: "Closed", postedDate: "Jun 1, 2026", closingDate: "Jul 1, 2026", description: "Support HR operations including onboarding, benefits administration, and employee record management." },
  { id: "20", title: "Solutions Architect", department: "Engineering", employmentType: "Contract", experience: "Lead", location: "Remote", applicants: 6, status: "Active", postedDate: "Jul 11, 2026", closingDate: "Aug 11, 2026", description: "Design end-to-end technical solutions for enterprise clients. Deep experience with cloud architecture and distributed systems required." },
  { id: "21", title: "Android Developer", department: "Engineering", employmentType: "Full-time", experience: "Mid", location: "Austin, TX", applicants: 14, status: "Active", postedDate: "Jul 6, 2026", closingDate: "Aug 6, 2026", description: "Develop and maintain our Android application using Kotlin and Jetpack Compose. Experience with REST APIs and offline-first architecture preferred." },
  { id: "22", title: "Business Analyst", department: "Operations", employmentType: "Full-time", experience: "Mid", location: "Chicago, IL", applicants: 17, status: "Active", postedDate: "Jul 2, 2026", closingDate: "Aug 2, 2026", description: "Bridge the gap between business needs and technical solutions through requirements gathering, process mapping, and stakeholder communication." },
];

const statusOptions = ["Draft", "Active", "Closed", "Archived"];
const employmentTypeOptions = ["Full-time", "Part-time", "Contract", "Freelance", "Internship"];
const experienceOptions = ["Entry", "Mid", "Senior", "Lead", "Executive"];
const locationOptions = [
  "San Francisco, CA",
  "New York, NY",
  "Austin, TX",
  "Remote",
  "Seattle, WA",
  "Chicago, IL",
  "Denver, CO",
  "Boston, MA",
  "Los Angeles, CA",
  "Washington, DC",
  "Miami, FL",
];
const postedDateOptions = [
  { label: "All Time", value: "" },
  { label: "Last 7 Days", value: "7" },
  { label: "Last 14 Days", value: "14" },
  { label: "Last 30 Days", value: "30" },
  { label: "Last 60 Days", value: "60" },
  { label: "Last 90 Days", value: "90" },
];

const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Most Applicants", value: "most_applicants" },
  { label: "Least Applicants", value: "least_applicants" },
  { label: "Job Title (A-Z)", value: "title_asc" },
  { label: "Job Title (Z-A)", value: "title_desc" },
];

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Draft: "secondary",
  Active: "default",
  Closed: "destructive",
  Archived: "outline",
};

export function JobsTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [employmentTypeFilter, setEmploymentTypeFilter] = useState("");
  const [experienceFilter, setExperienceFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [postedDateFilter, setPostedDateFilter] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);

  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [archiveDialogOpen, setArchiveDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [duplicateDialogOpen, setDuplicateDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [editJobData, setEditJobData] = useState<JobFormData | null>(null);
  const [duplicateJobData, setDuplicateJobData] = useState<JobFormData | null>(null);

  const pageSize = 10;

  const activeFilters = useMemo(() => {
    const filters: FilterOption[] = [];
    if (statusFilter) filters.push({ label: `Status: ${statusFilter}`, value: `status:${statusFilter}` });
    if (departmentFilter) filters.push({ label: `Department: ${departmentFilter}`, value: `dept:${departmentFilter}` });
    if (employmentTypeFilter) filters.push({ label: `Type: ${employmentTypeFilter}`, value: `type:${employmentTypeFilter}` });
    if (experienceFilter) filters.push({ label: `Experience: ${experienceFilter}`, value: `exp:${experienceFilter}` });
    if (locationFilter) filters.push({ label: `Location: ${locationFilter}`, value: `loc:${locationFilter}` });
    if (postedDateFilter) {
      const label = postedDateOptions.find((o) => o.value === postedDateFilter)?.label ?? postedDateFilter;
      filters.push({ label: `Posted: ${label}`, value: `posted:${postedDateFilter}` });
    }
    return filters;
  }, [statusFilter, departmentFilter, employmentTypeFilter, experienceFilter, locationFilter, postedDateFilter]);

  const filteredJobs = useMemo(() => {
    let result = [...initialJobs];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((j) => j.title.toLowerCase().includes(q));
    }

    if (statusFilter) result = result.filter((j) => j.status === statusFilter);
    if (departmentFilter) result = result.filter((j) => j.department === departmentFilter);
    if (employmentTypeFilter) result = result.filter((j) => j.employmentType === employmentTypeFilter);
    if (experienceFilter) result = result.filter((j) => j.experience === experienceFilter);
    if (locationFilter) result = result.filter((j) => j.location === locationFilter);
    if (postedDateFilter) {
      const now = new Date("July 21, 2026");
      const days = parseInt(postedDateFilter, 10);
      const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
      result = result.filter((j) => new Date(j.postedDate) >= cutoff);
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "newest": return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
        case "oldest": return new Date(a.postedDate).getTime() - new Date(b.postedDate).getTime();
        case "most_applicants": return b.applicants - a.applicants;
        case "least_applicants": return a.applicants - b.applicants;
        case "title_asc": return a.title.localeCompare(b.title);
        case "title_desc": return b.title.localeCompare(a.title);
        default: return 0;
      }
    });

    return result;
  }, [searchQuery, statusFilter, departmentFilter, employmentTypeFilter, experienceFilter, locationFilter, postedDateFilter, sortBy]);

  const totalPages = Math.ceil(filteredJobs.length / pageSize);
  const paginatedJobs = filteredJobs.slice((page - 1) * pageSize, page * pageSize);

  const resetFilters = () => {
    setSearchQuery("");
    setStatusFilter("");
    setDepartmentFilter("");
    setEmploymentTypeFilter("");
    setExperienceFilter("");
    setLocationFilter("");
    setPostedDateFilter("");
    setSortBy("newest");
    setPage(1);
  };

  const handleRemoveFilter = (value: string) => {
    const [type] = value.split(":");
    switch (type) {
      case "status": setStatusFilter(""); break;
      case "dept": setDepartmentFilter(""); break;
      case "type": setEmploymentTypeFilter(""); break;
      case "exp": setExperienceFilter(""); break;
      case "loc": setLocationFilter(""); break;
      case "posted": setPostedDateFilter(""); break;
    }
    setPage(1);
  };

  const handleFilterChange = (
    setter: (v: string) => void
  ) => (value: string) => {
    setter(value);
    setPage(1);
  };

  const handleView = (job: Job) => {
    setSelectedJob(job);
    setViewDialogOpen(true);
  };

  const handleEdit = (job: Job) => {
    setEditJobData({
      jobTitle: job.title,
      jobRole: "",
      department: job.department,
      employmentType: job.employmentType.toLowerCase().replace(/\s+/g, "-"),
      experienceLevel: job.experience.toLowerCase(),
      workplaceType: "",
      location: job.location,
      numOpenings: 1,
      salaryRange: "",
      applicationDeadline: "",
      requiredSkills: "",
      preferredSkills: "",
      jobDescription: job.description ?? "",
      responsibilities: "",
      requirements: "",
      allowRemote: true,
      aiAssessment: false,
      codingAssessment: false,
    });
    setEditDialogOpen(true);
  };

  const handleDuplicate = (job: Job) => {
    setDuplicateJobData({
      jobTitle: `${job.title} (Copy)`,
      jobRole: "",
      department: job.department,
      employmentType: job.employmentType.toLowerCase().replace(/\s+/g, "-"),
      experienceLevel: job.experience.toLowerCase(),
      workplaceType: "",
      location: job.location,
      numOpenings: 1,
      salaryRange: "",
      applicationDeadline: "",
      requiredSkills: "",
      preferredSkills: "",
      jobDescription: job.description ?? "",
      responsibilities: "",
      requirements: "",
      allowRemote: true,
      aiAssessment: false,
      codingAssessment: false,
    });
    setDuplicateDialogOpen(true);
  };

  const handleArchive = (job: Job) => {
    setSelectedJob(job);
    setArchiveDialogOpen(true);
  };

  const handleDelete = (job: Job) => {
    setSelectedJob(job);
    setDeleteDialogOpen(true);
  };

  const confirmArchive = () => {
    setArchiveDialogOpen(false);
    setSelectedJob(null);
  };

  const confirmDelete = () => {
    setDeleteDialogOpen(false);
    setSelectedJob(null);
  };

  const selectedSortLabel = sortOptions.find((o) => o.value === sortBy)?.label ?? "Newest";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          placeholder="Search Jobs..."
          value={searchQuery}
          onChange={(v) => { setSearchQuery(v); setPage(1); }}
          className="w-full sm:max-w-72"
        />
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size={undefined} className="gap-1 h-8 sm:h-7 px-2 sm:px-2.5 text-xs sm:text-[0.8rem]" />}
            >
              <span className="truncate max-w-20 sm:max-w-none">Status{statusFilter ? `: ${statusFilter}` : ""}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={statusFilter}
                onValueChange={handleFilterChange(setStatusFilter)}
              >
                <DropdownMenuRadioItem value="">All Statuses</DropdownMenuRadioItem>
                {statusOptions.map((option) => (
                  <DropdownMenuRadioItem key={option} value={option}>
                    {option}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size={undefined} className="gap-1 h-8 sm:h-7 px-2 sm:px-2.5 text-xs sm:text-[0.8rem]" />}
            >
              <span className="truncate max-w-20 sm:max-w-none">Dept{departmentFilter ? `: ${departmentFilter}` : ""}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={departmentFilter}
                onValueChange={handleFilterChange(setDepartmentFilter)}
              >
                <DropdownMenuRadioItem value="">All Departments</DropdownMenuRadioItem>
                {departments.map((option) => (
                  <DropdownMenuRadioItem key={option} value={option}>
                    {option}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size={undefined} className="gap-1 h-8 sm:h-7 px-2 sm:px-2.5 text-xs sm:text-[0.8rem]" />}
            >
              <span className="truncate max-w-20 sm:max-w-none">Type{employmentTypeFilter ? `: ${employmentTypeFilter}` : ""}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={employmentTypeFilter}
                onValueChange={handleFilterChange(setEmploymentTypeFilter)}
              >
                <DropdownMenuRadioItem value="">All Types</DropdownMenuRadioItem>
                {employmentTypeOptions.map((option) => (
                  <DropdownMenuRadioItem key={option} value={option}>
                    {option}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size={undefined} className="gap-1 h-8 sm:h-7 px-2 sm:px-2.5 text-xs sm:text-[0.8rem]" />}
            >
              <span className="truncate max-w-16 sm:max-w-none">Level{experienceFilter ? `: ${experienceFilter}` : ""}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={experienceFilter}
                onValueChange={handleFilterChange(setExperienceFilter)}
              >
                <DropdownMenuRadioItem value="">All Levels</DropdownMenuRadioItem>
                {experienceOptions.map((option) => (
                  <DropdownMenuRadioItem key={option} value={option}>
                    {option}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size={undefined} className="gap-1 h-8 sm:h-7 px-2 sm:px-2.5 text-xs sm:text-[0.8rem]" />}
            >
              <span className="truncate max-w-20 sm:max-w-none">Location{locationFilter ? `: ${locationFilter}` : ""}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={locationFilter}
                onValueChange={handleFilterChange(setLocationFilter)}
              >
                <DropdownMenuRadioItem value="">All Locations</DropdownMenuRadioItem>
                {locationOptions.map((option) => (
                  <DropdownMenuRadioItem key={option} value={option}>
                    {option}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size={undefined} className="gap-1 h-8 sm:h-7 px-2 sm:px-2.5 text-xs sm:text-[0.8rem]" />}
            >
              <span className="truncate max-w-20 sm:max-w-none">
                Posted{postedDateFilter
                  ? `: ${postedDateOptions.find((o) => o.value === postedDateFilter)?.label ?? postedDateFilter}`
                  : ""}
              </span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={postedDateFilter}
                onValueChange={handleFilterChange(setPostedDateFilter)}
              >
                {postedDateOptions.map((option) => (
                  <DropdownMenuRadioItem key={option.value} value={option.value}>
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size={undefined} className="gap-1 h-8 sm:h-7 px-2 sm:px-2.5 text-xs sm:text-[0.8rem]" />}
            >
              <span className="truncate max-w-24 sm:max-w-none">Sort: {selectedSortLabel}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={sortBy}
                onValueChange={(v) => { setSortBy(v); setPage(1); }}
              >
                {sortOptions.map((option) => (
                  <DropdownMenuRadioItem key={option.value} value={option.value}>
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {activeFilters.length > 0 && (
            <Button variant="ghost" size={undefined} className="h-8 sm:h-7 px-2 text-xs sm:text-[0.8rem]" onClick={resetFilters}>
              Reset
            </Button>
          )}
        </div>
      </div>

      {activeFilters.length > 0 && (
        <Filters
          filters={activeFilters}
          onRemove={handleRemoveFilter}
          onClearAll={resetFilters}
        />
      )}

      {filteredJobs.length === 0 ? (
        <EmptyState
          icon={
            searchQuery
              ? Search
              : statusFilter === "Archived" && activeFilters.length === 1
                ? Archive
                : activeFilters.length > 0
                  ? SlidersHorizontal
                  : Briefcase
          }
          title={
            searchQuery
              ? "No search results"
              : statusFilter === "Archived" && activeFilters.length === 1
                ? "No archived jobs"
                : activeFilters.length > 0
                  ? "No matching jobs"
                  : "No jobs yet"
          }
          description={
            searchQuery
              ? "Try adjusting your search terms to find what you are looking for."
              : statusFilter === "Archived" && activeFilters.length === 1
                ? "Archived jobs will appear here. Archive a job to remove it from active listings."
                : activeFilters.length > 0
                  ? "Try adjusting your filter criteria or clear all filters to see all jobs."
                  : "Get started by creating your first job posting."
          }
          action={
            searchQuery ? undefined : activeFilters.length > 0 ? (
              <Button variant="outline" onClick={resetFilters}>
                {statusFilter === "Archived" && activeFilters.length === 1 ? "Show all jobs" : "Clear filters"}
              </Button>
            ) : (
              <PostJobModal />
            )
          }
        />
      ) : (
        <>
          {/* Mobile: Card layout */}
          <div className="space-y-3 md:hidden">
            {paginatedJobs.map((job) => (
              <div
                key={job.id}
                className="relative rounded-lg border border-border bg-card p-3 pr-10"
              >
                <div className="absolute top-2 right-2">
                  <ActionMenu
                    items={[
                      { label: "View", icon: Eye, onClick: () => handleView(job) },
                      { label: "Edit", icon: Pencil, onClick: () => handleEdit(job) },
                      { label: "Duplicate", icon: Copy, onClick: () => handleDuplicate(job) },
                      { label: "Archive", icon: Archive, onClick: () => handleArchive(job), destructive: true },
                      { label: "Delete", icon: Trash2, onClick: () => handleDelete(job), destructive: true },
                    ]}
                  />
                </div>
                <div className="space-y-2.5">
                  <div>
                    <p className="text-sm font-medium text-foreground truncate pr-2">{job.title}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusVariant[job.status]}>{job.status}</Badge>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground"><Users className="h-3 w-3" />{job.applicants} applicants</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
                    <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" />{job.employmentType}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{job.experience}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" />Posted: {job.postedDate}</span>
                    <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" />Closing: {job.closingDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet: Table layout */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-border">
            <Table className="min-w-280 sm:min-w-300">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-0 sm:w-auto">Job Title</TableHead>
                  <TableHead className="w-0 sm:w-auto">Employment Type</TableHead>
                  <TableHead className="w-0 sm:w-auto">Experience</TableHead>
                  <TableHead className="w-0 sm:w-auto">Location</TableHead>
                  <TableHead className="w-0 text-right sm:w-auto">Applicants</TableHead>
                  <TableHead className="w-0 sm:w-auto">Status</TableHead>
                  <TableHead className="w-0 sm:w-auto">Posted Date</TableHead>
                  <TableHead className="w-0 sm:w-auto">Closing Date</TableHead>
                  <TableHead className="w-0 text-right sm:w-auto">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedJobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="max-w-40 sm:max-w-none">
                      <p className="truncate text-sm font-medium text-foreground" title={job.title}>{job.title}</p>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{job.employmentType}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{job.experience}</span>
                    </TableCell>
                    <TableCell className="max-w-28 sm:max-w-none">
                      <p className="truncate text-sm text-muted-foreground" title={job.location}>{job.location}</p>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-right">
                      <span className="text-sm tabular-nums text-muted-foreground">{job.applicants}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <Badge variant={statusVariant[job.status]}>{job.status}</Badge>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{job.postedDate}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{job.closingDate}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-right">
                      <ActionMenu
                        items={[
                          { label: "View", icon: Eye, onClick: () => handleView(job) },
                          { label: "Edit", icon: Pencil, onClick: () => handleEdit(job) },
                          { label: "Duplicate", icon: Copy, onClick: () => handleDuplicate(job) },
                          { label: "Archive", icon: Archive, onClick: () => handleArchive(job), destructive: true },
                          { label: "Delete", icon: Trash2, onClick: () => handleDelete(job), destructive: true },
                        ]}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {totalPages > 1 && (
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
              <p className="text-sm text-muted-foreground order-2 sm:order-1">
                Showing {(page - 1) * pageSize + 1} to{" "}
                {Math.min(page * pageSize, filteredJobs.length)} of{" "}
                {filteredJobs.length} results
              </p>
              <Pagination className="order-1 sm:order-2">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      text="Prev"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      aria-disabled={page === 1}
                      className={cn(page === 1 && "pointer-events-none opacity-50")}
                    />
                  </PaginationItem>
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum: number;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (page <= 3) {
                      pageNum = i + 1;
                    } else if (page >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = page - 2 + i;
                    }
                    return (
                      <PaginationItem key={pageNum}>
                        <PaginationLink
                          isActive={page === pageNum}
                          onClick={() => setPage(pageNum)}
                        >
                          {pageNum}
                        </PaginationLink>
                      </PaginationItem>
                    );
                  })}
                  <PaginationItem>
                    <PaginationNext
                      text="Next"
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      aria-disabled={page === totalPages}
                      className={cn(
                        page === totalPages && "pointer-events-none opacity-50"
                      )}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </>
      )}

      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedJob?.title}</DialogTitle>
            <DialogDescription>
              {selectedJob?.employmentType} &middot; {selectedJob?.experience} &middot; {selectedJob?.location}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Status</p>
                {selectedJob && (
                  <Badge variant={statusVariant[selectedJob.status]} className="mt-1">
                    {selectedJob.status}
                  </Badge>
                )}
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Applicants</p>
                <p className="mt-1 text-sm text-foreground">{selectedJob?.applicants}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Posted Date</p>
                <p className="mt-1 text-sm text-foreground">{selectedJob?.postedDate}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Closing Date</p>
                <p className="mt-1 text-sm text-foreground">{selectedJob?.closingDate}</p>
              </div>
            </div>
            {selectedJob?.description && (
              <div>
                <p className="text-xs font-medium text-muted-foreground">Description</p>
                <p className="mt-1 text-sm text-foreground">{selectedJob.description}</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmationDialog
        open={archiveDialogOpen}
        onOpenChange={setArchiveDialogOpen}
        title="Archive Job"
        description="Archived jobs are hidden from active listings but can be restored later."
        confirmLabel="Archive"
        variant="default"
        onConfirm={confirmArchive}
      />

      <ConfirmationDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Job"
        description="Deleting a job permanently removes it."
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={confirmDelete}
      />

      <PostJobModal
        mode="edit"
        job={editJobData}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
      />

      <PostJobModal
        mode="create"
        job={duplicateJobData}
        open={duplicateDialogOpen}
        onOpenChange={setDuplicateDialogOpen}
      />
    </div>
  );
}
