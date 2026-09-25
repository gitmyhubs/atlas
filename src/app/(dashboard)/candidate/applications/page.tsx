"use client";

import { useState, useMemo, useEffect } from "react";
import { PageHeader } from "@/components/ui/page-header";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { Filters, type FilterOption } from "@/components/ui/filters";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { SlidersHorizontal, ChevronDown, ExternalLink, Check, SearchX } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";

interface Application {
  id: string;
  jobTitle: string;
  company: string;
  interviewStage: string;
  recruiterName: string;
  appliedDate: string;
  status: string;
}

const applications: Application[] = [
  {
    id: "1",
    jobTitle: "Senior Frontend Developer",
    company: "TechCorp Inc",
    interviewStage: "Technical Interview",
    recruiterName: "Sarah Mitchell",
    appliedDate: "2026-07-05",
    status: "Interview Scheduled",
  },
  {
    id: "2",
    jobTitle: "Full Stack Developer",
    company: "StartupXYZ",
    interviewStage: "Resume Review",
    recruiterName: "James Wilson",
    appliedDate: "2026-07-01",
    status: "Under Review",
  },
  {
    id: "3",
    jobTitle: "Backend Developer",
    company: "CompanyInc",
    interviewStage: "Assessment",
    recruiterName: "Emily Chen",
    appliedDate: "2026-06-24",
    status: "Assessment Pending",
  },
  {
    id: "4",
    jobTitle: "DevOps Engineer",
    company: "BigEnterprise",
    interviewStage: "Rejected",
    recruiterName: "Michael Brown",
    appliedDate: "2026-06-17",
    status: "Rejected",
  },
  {
    id: "5",
    jobTitle: "Frontend Developer",
    company: "TechCorp Inc",
    interviewStage: "Offer",
    recruiterName: "Sarah Mitchell",
    appliedDate: "2026-06-10",
    status: "Offer Received",
  },
  {
    id: "6",
    jobTitle: "React Developer",
    company: "WebCo",
    interviewStage: "Phone Screen",
    recruiterName: "Lisa Park",
    appliedDate: "2026-07-07",
    status: "Under Review",
  },
  {
    id: "7",
    jobTitle: "UI Engineer",
    company: "DesignLab",
    interviewStage: "Portfolio Review",
    recruiterName: "David Kim",
    appliedDate: "2026-07-03",
    status: "Interview Scheduled",
  },
  {
    id: "8",
    jobTitle: "Software Engineer",
    company: "MegaCorp",
    interviewStage: "Pending",
    recruiterName: "Anna Lopez",
    appliedDate: "2026-07-06",
    status: "Applied",
  },
  {
    id: "9",
    jobTitle: "Platform Engineer",
    company: "CloudBase",
    interviewStage: "Technical Interview",
    recruiterName: "Tom Harris",
    appliedDate: "2026-06-28",
    status: "Interview Scheduled",
  },
  {
    id: "10",
    jobTitle: "App Developer",
    company: "MobileFirst",
    interviewStage: "Assessment",
    recruiterName: "Rachel Green",
    appliedDate: "2026-06-20",
    status: "Assessment Pending",
  },
  {
    id: "11",
    jobTitle: "Frontend Architect",
    company: "ScaleUp",
    interviewStage: "Final Round",
    recruiterName: "Kevin Tran",
    appliedDate: "2026-06-15",
    status: "Offer Received",
  },
  {
    id: "12",
    jobTitle: "JavaScript Developer",
    company: "ScriptCo",
    interviewStage: "Rejected",
    recruiterName: "Maria Santos",
    appliedDate: "2026-06-12",
    status: "Rejected",
  },
];

const statusColors: Record<string, string> = {
  Applied: "bg-muted text-muted-foreground",
  "Under Review": "bg-warning/10 text-warning",
  "Assessment Pending": "bg-muted text-muted-foreground",
  "Interview Scheduled": "bg-primary/10 text-primary",
  "Offer Received": "bg-success/10 text-success",
  Rejected: "bg-error/10 text-error",
};

const statusDotColors: Record<string, string> = {
  Applied: "bg-muted-foreground",
  "Under Review": "bg-warning",
  "Assessment Pending": "bg-muted-foreground",
  "Interview Scheduled": "bg-primary",
  "Offer Received": "bg-success",
  Rejected: "bg-error",
};

const statusOptions = [
  "Applied",
  "Under Review",
  "Assessment Pending",
  "Interview Scheduled",
  "Offer Received",
  "Rejected",
];

const PAGE_SIZE = 5;

function formatDate(dateStr: string, now: Date): string {
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
        statusColors[status]
      )}
    >
      <span
        className={cn("h-1.5 w-1.5 shrink-0 rounded-full", statusDotColors[status])}
      />
      <span className="max-w-25 truncate sm:max-w-none">{status}</span>
    </span>
  );
}

export default function CandidateApplicationsPage() {
  const [search, setSearch] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setNow(new Date());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const filteredApplications = useMemo(() => {
    let result = applications;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (app) =>
          app.jobTitle.toLowerCase().includes(q) ||
          app.company.toLowerCase().includes(q) ||
          app.recruiterName.toLowerCase().includes(q)
      );
    }

    if (activeFilters.length > 0) {
      result = result.filter((app) => activeFilters.includes(app.status));
    }

    return result;
  }, [search, activeFilters]);

  const totalPages = Math.ceil(filteredApplications.length / PAGE_SIZE);
  const paginatedApplications = filteredApplications.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const handleFilterToggle = (status: string) => {
    setActiveFilters((prev) =>
      prev.includes(status)
        ? prev.filter((f) => f !== status)
        : [...prev, status]
    );
    setPage(1);
  };

  const handleRemoveFilter = (value: string) => {
    setActiveFilters((prev) => prev.filter((f) => f !== value));
    setPage(1);
  };

  const handleClearAll = () => {
    setActiveFilters([]);
    setPage(1);
  };

  const handleView = (app: Application) => {
    setSelectedApplication(app);
    setViewDialogOpen(true);
  };

  const filterBadges: FilterOption[] = activeFilters.map((f) => ({
    label: f,
    value: f,
  }));

  return (
    <div className="min-w-0 space-y-4 sm:space-y-6">
      <PageHeader
        title="Applications"
        description="Track the status of your job applications."
      />

      <div className="space-y-3 sm:space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            placeholder="Search jobs, companies, recruiters..."
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            className="w-full sm:max-w-sm sm:flex-1"
          />

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  className={cn(
                    "min-h-11 gap-1.5 px-3 sm:min-h-8 sm:px-2.5",
                    activeFilters.length > 0 && "border-primary/50 bg-primary/5 text-primary"
                  )}
                >
                  <SlidersHorizontal className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  <span className="sm:hidden">Filter</span>
                  <span className="hidden sm:inline">Status</span>
                  {activeFilters.length > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                      {activeFilters.length}
                    </span>
                  )}
                  <ChevronDown className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleClearAll}>
                  <span
                    className={cn(
                      "mr-1.5 inline-block h-2 w-2 rounded-full",
                      activeFilters.length === 0
                        ? "bg-primary"
                        : "bg-muted-foreground/30"
                    )}
                  />
                  All
                  {activeFilters.length === 0 && (
                    <Check className="ml-auto h-3.5 w-3.5 text-primary" />
                  )}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {statusOptions.map((status) => (
                  <DropdownMenuItem
                    key={status}
                    onClick={() => handleFilterToggle(status)}
                  >
                    <span
                      className={cn(
                        "mr-1.5 inline-block h-2 w-2 rounded-full",
                        activeFilters.includes(status)
                          ? "bg-primary"
                          : "bg-muted-foreground/30"
                      )}
                    />
                    {status}
                    {activeFilters.includes(status) && (
                      <Check className="ml-auto h-3.5 w-3.5 text-primary" />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Filters
          filters={filterBadges}
          onRemove={handleRemoveFilter}
          onClearAll={handleClearAll}
        />
      </div>

      {/* Mobile: Card layout */}
      <div className="md:hidden space-y-3">
        {paginatedApplications.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No applications found"
            description="No applications match your current filters. Try adjusting your search or filter criteria."
            action={
              (search || activeFilters.length > 0) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearch("");
                    setActiveFilters([]);
                    setPage(1);
                  }}
                >
                  Clear filters
                </Button>
              )
            }
          />
        ) : (
          paginatedApplications.map((app) => (
            <div
              key={app.id}
              className="rounded-lg border border-border bg-card p-3 transition-colors hover:bg-muted/30"
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <h3 className="min-w-0 text-sm font-medium text-foreground">
                  {app.jobTitle}
                </h3>
                <StatusBadge status={app.status} />
              </div>

              <div className="mb-2.5 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <div className="min-w-0">
                  <span className="text-muted-foreground/60">Company</span>
                  <p className="truncate font-medium text-foreground/80">{app.company}</p>
                </div>
                <div className="min-w-0">
                  <span className="text-muted-foreground/60">Stage</span>
                  <p className="truncate font-medium text-foreground/80">{app.interviewStage}</p>
                </div>
                <div className="min-w-0">
                  <span className="text-muted-foreground/60">Recruiter</span>
                  <p className="truncate font-medium text-foreground/80">{app.recruiterName}</p>
                </div>
                <div className="min-w-0">
                  <span className="text-muted-foreground/60">Applied</span>
                  <p className="truncate font-medium text-foreground/80">{now ? formatDate(app.appliedDate, now) : app.appliedDate}</p>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  className="min-h-11 gap-1 px-3 sm:min-h-8 sm:px-2.5"
                  onClick={() => handleView(app)}
                >
                  View
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Tablet+: Table layout */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-border bg-card">
        <Table className="min-w-150 lg:min-w-0">
          <TableHeader>
            <TableRow>
              <TableHead>Job Title</TableHead>
              <TableHead className="hidden lg:table-cell">Company</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead className="hidden xl:table-cell">Recruiter</TableHead>
              <TableHead className="hidden xl:table-cell">Applied</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedApplications.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-24"
                >
                  <EmptyState
                    icon={SearchX}
                    title="No applications found"
                    description="No applications match your current filters. Try adjusting your search or filter criteria."
                    action={
                      (search || activeFilters.length > 0) && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSearch("");
                            setActiveFilters([]);
                            setPage(1);
                          }}
                        >
                          Clear filters
                        </Button>
                      )
                    }
                  />
                </TableCell>
              </TableRow>
            ) : (
              paginatedApplications.map((app) => (
                <TableRow key={app.id}>
                  <TableCell className="min-w-0 max-w-45 text-sm font-medium text-foreground">
                    <span className="block truncate">{app.jobTitle}</span>
                  </TableCell>
                  <TableCell className="hidden min-w-0 max-w-35 text-sm text-muted-foreground lg:table-cell">
                    <span className="block truncate">{app.company}</span>
                  </TableCell>
                  <TableCell className="hidden min-w-0 max-w-40 text-sm text-muted-foreground md:table-cell">
                    <span className="block truncate">{app.interviewStage}</span>
                  </TableCell>
                  <TableCell className="hidden min-w-0 max-w-35 text-sm text-muted-foreground xl:table-cell">
                    <span className="block truncate">{app.recruiterName}</span>
                  </TableCell>
                  <TableCell className="hidden min-w-0 text-xs text-muted-foreground xl:table-cell">
                    <span className="block truncate">{now ? formatDate(app.appliedDate, now) : app.appliedDate}</span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={app.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="gap-1" onClick={() => handleView(app)}>
                      View
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between sm:gap-4">
          <p className="hidden text-center text-xs text-muted-foreground sm:block sm:text-left sm:text-sm">
            Showing {(page - 1) * PAGE_SIZE + 1} to{" "}
            {Math.min(page * PAGE_SIZE, filteredApplications.length)} of{" "}
            {filteredApplications.length} applications
          </p>
          <p className="text-xs text-muted-foreground sm:hidden">
            {(page - 1) * PAGE_SIZE + 1}–
            {Math.min(page * PAGE_SIZE, filteredApplications.length)} of{" "}
            {filteredApplications.length}
          </p>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  text="Prev"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  aria-disabled={page === 1}
                  className={cn(
                    page === 1 && "pointer-events-none opacity-50"
                  )}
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
                  <PaginationItem key={pageNum} className="hidden sm:list-item">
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
                  onClick={() =>
                    setPage((p) => Math.min(totalPages, p + 1))
                  }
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

      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedApplication?.jobTitle}</DialogTitle>
            <DialogDescription>
              {selectedApplication?.company} &middot; {selectedApplication?.recruiterName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Status</p>
                {selectedApplication && (
                  <StatusBadge status={selectedApplication.status} />
                )}
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Current Stage</p>
                <p className="mt-1 text-sm text-foreground">{selectedApplication?.interviewStage}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Applied Date</p>
                <p className="mt-1 text-sm text-foreground">{selectedApplication?.appliedDate && now ? formatDate(selectedApplication.appliedDate, now) : ""}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Recruiter</p>
                <p className="mt-1 text-sm text-foreground">{selectedApplication?.recruiterName}</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
