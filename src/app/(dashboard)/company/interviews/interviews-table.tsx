"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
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
import { EmptyState } from "@/components/ui/empty-state";
import { ScheduleInterviewModal, type ScheduleInterviewFormData } from "@/components/schedule-interview-modal";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { cn } from "@/lib/utils";
import {
  Eye,
  Pencil,
  MessageSquare,
  XCircle,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Calendar,
  Clock,
  User,
} from "lucide-react";

interface Interview {
  id: string;
  candidate: string;
  role: string;
  type: string;
  interviewer: string;
  date: string;
  time: string;
  duration: string;
  notes: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}

const initialInterviews: Interview[] = [
  { id: "1", candidate: "Sarah Chen", role: "Senior Frontend", type: "Technical", interviewer: "John Doe", date: "Tomorrow", time: "10:00 AM", duration: "60 min", notes: "Focus on React and system design.", status: "Scheduled" },
  { id: "2", candidate: "Marcus Johnson", role: "Product Manager", type: "Culture Fit", interviewer: "Jane Smith", date: "In 2 days", time: "2:00 PM", duration: "45 min", notes: "Assess leadership and team collaboration.", status: "Scheduled" },
  { id: "3", candidate: "Priya Patel", role: "DevOps Engineer", type: "System Design", interviewer: "John Doe", date: "In 3 days", time: "11:00 AM", duration: "90 min", notes: "Review CI/CD pipeline experience.", status: "Scheduled" },
  { id: "4", candidate: "Alex Kim", role: "Backend Developer", type: "Technical", interviewer: "Jane Smith", date: "Last week", time: "3:00 PM", duration: "60 min", notes: "Deep dive into API design and databases.", status: "Completed" },
  { id: "5", candidate: "Emily Rodriguez", role: "UX Designer", type: "Portfolio Review", interviewer: "John Doe", date: "2 weeks ago", time: "9:00 AM", duration: "45 min", notes: "Review design portfolio and process.", status: "Completed" },
  { id: "6", candidate: "David Park", role: "Data Scientist", type: "Behavioral", interviewer: "Jane Smith", date: "Last month", time: "1:00 PM", duration: "30 min", notes: "Evaluate problem-solving approach.", status: "Cancelled" },
  { id: "7", candidate: "Lisa Wang", role: "Frontend Developer", type: "HR Screen", interviewer: "John Doe", date: "In 5 days", time: "4:00 PM", duration: "30 min", notes: "Initial screening and culture check.", status: "Scheduled" },
  { id: "8", candidate: "James Miller", role: "Backend Developer", type: "Technical", interviewer: "Jane Smith", date: "3 days ago", time: "11:30 AM", duration: "60 min", notes: "Algorithm and data structure assessment.", status: "Completed" },
  { id: "9", candidate: "Sofia Garcia", role: "Product Manager", type: "Culture Fit", interviewer: "John Doe", date: "Last week", time: "2:30 PM", duration: "45 min", notes: "Team fit and communication style.", status: "Completed" },
  { id: "10", candidate: "Ryan Lee", role: "DevOps Engineer", type: "System Design", interviewer: "Jane Smith", date: "2 weeks ago", time: "10:00 AM", duration: "90 min", notes: "Cloud infrastructure and scaling.", status: "Cancelled" },
  { id: "11", candidate: "Anna Thompson", role: "UX Designer", type: "Portfolio Review", interviewer: "John Doe", date: "In 1 week", time: "3:30 PM", duration: "45 min", notes: "Review recent project case studies.", status: "Scheduled" },
  { id: "12", candidate: "Michael Brown", role: "Senior Frontend", type: "Technical", interviewer: "Jane Smith", date: "Yesterday", time: "9:30 AM", duration: "60 min", notes: "Performance optimization and testing.", status: "Completed" },
];

const statusOptions = ["Scheduled", "Completed", "Cancelled"];
const typeOptions = ["Technical", "Culture Fit", "System Design", "Portfolio Review", "Behavioral", "HR Screen", "Final"];

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Scheduled: "default",
  Completed: "secondary",
  Cancelled: "destructive",
};

const relativeDateToISO = (relative: string): string => {
  const now = new Date();
  const map: Record<string, number> = {
    "Yesterday": -1,
    "Tomorrow": 1,
    "In 2 days": 2,
    "In 3 days": 3,
    "In 5 days": 5,
    "In 1 week": 7,
    "Last week": -7,
    "3 days ago": -3,
    "2 weeks ago": -14,
    "Last month": -30,
  };
  const offset = map[relative];
  if (offset === undefined) return "";
  const d = new Date(now);
  d.setDate(d.getDate() + offset);
  return d.toISOString().split("T")[0];
};

const timeTo24h = (time: string): string => {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return "";
  let hours = parseInt(match[1], 10);
  const minutes = match[2];
  const period = match[3].toUpperCase();
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return `${String(hours).padStart(2, "0")}:${minutes}`;
};

export function InterviewsTable() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [page, setPage] = useState(1);
  const [interviews, setInterviews] = useState<Interview[]>(initialInterviews);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editInterviewData, setEditInterviewData] = useState<ScheduleInterviewFormData | null>(null);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null);

  const pageSize = 10;

  const activeFilters = useMemo(() => {
    const filters: FilterOption[] = [];
    if (statusFilter) filters.push({ label: `Status: ${statusFilter}`, value: `status:${statusFilter}` });
    if (typeFilter) filters.push({ label: `Type: ${typeFilter}`, value: `type:${typeFilter}` });
    return filters;
  }, [statusFilter, typeFilter]);

  const filteredInterviews = useMemo(() => {
    let result = [...interviews];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (i) =>
          i.candidate.toLowerCase().includes(q) ||
          i.role.toLowerCase().includes(q) ||
          i.interviewer.toLowerCase().includes(q)
      );
    }

    if (statusFilter) result = result.filter((i) => i.status === statusFilter);
    if (typeFilter) result = result.filter((i) => i.type === typeFilter);

    return result;
  }, [interviews, searchQuery, statusFilter, typeFilter]);

  const totalPages = Math.ceil(filteredInterviews.length / pageSize);
  const paginatedInterviews = filteredInterviews.slice((page - 1) * pageSize, page * pageSize);

  const resetFilters = () => {
    setSearchQuery("");
    setStatusFilter("");
    setTypeFilter("");
    setPage(1);
  };

  const handleRemoveFilter = (value: string) => {
    const [type] = value.split(":");
    switch (type) {
      case "status": setStatusFilter(""); break;
      case "type": setTypeFilter(""); break;
    }
    setPage(1);
  };

  const handleFilterChange = (setter: (v: string) => void) => (value: string) => {
    setter(value);
    setPage(1);
  };

  const handleViewDetails = (id: string) => {
    router.push(`/company/interviews/${id}`);
  };

  const handleEdit = (interview: Interview) => {
    setEditInterviewData({
      candidate: interview.candidate,
      job: interview.role,
      interviewType: interview.type,
      interviewer: interview.interviewer,
      date: relativeDateToISO(interview.date),
      time: timeTo24h(interview.time),
      duration: interview.duration,
      notes: interview.notes,
    });
    setEditModalOpen(true);
  };

  const handleSubmitFeedback = (id: string) => {
    router.push(`/company/interviews/${id}/feedback`);
  };

  const handleCancelClick = (id: string) => {
    setCancelTargetId(id);
    setCancelDialogOpen(true);
  };

  const handleCancelConfirm = () => {
    if (cancelTargetId) {
      setInterviews((prev) =>
        prev.map((i) =>
          i.id === cancelTargetId ? { ...i, status: "Cancelled" as const } : i
        )
      );
      setCancelTargetId(null);
      setCancelDialogOpen(false);
    }
  };

  const getActionItems = (interview: Interview) => [
    { label: "View Details", icon: Eye, onClick: () => handleViewDetails(interview.id) },
    { label: "Edit Interview", icon: Pencil, onClick: () => handleEdit(interview) },
    { label: "Submit Feedback", icon: MessageSquare, onClick: () => handleSubmitFeedback(interview.id) },
    ...(interview.status === "Scheduled"
      ? [{ label: "Cancel Interview", icon: XCircle, destructive: true as const, onClick: () => handleCancelClick(interview.id) }]
      : []),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          placeholder="Search interviews..."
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
              <span className="truncate max-w-20 sm:max-w-none">Type{typeFilter ? `: ${typeFilter}` : ""}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={typeFilter}
                onValueChange={handleFilterChange(setTypeFilter)}
              >
                <DropdownMenuRadioItem value="">All Types</DropdownMenuRadioItem>
                {typeOptions.map((option) => (
                  <DropdownMenuRadioItem key={option} value={option}>
                    {option}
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

      {filteredInterviews.length === 0 ? (
        <EmptyState
          icon={
            searchQuery
              ? Search
              : activeFilters.length > 0
                ? SlidersHorizontal
                : Calendar
          }
          title={
            searchQuery
              ? "No search results"
              : activeFilters.length > 0
                ? "No matching interviews"
                : "No interviews yet"
          }
          description={
            searchQuery
              ? "Try adjusting your search terms to find what you are looking for."
              : activeFilters.length > 0
                ? "Try adjusting your filter criteria or clear all filters to see all interviews."
                : "Get started by scheduling your first interview."
          }
        />
      ) : (
        <>
          <div className="space-y-3 md:hidden">
            {paginatedInterviews.map((interview) => (
              <div
                key={interview.id}
                className="relative rounded-lg border border-border bg-card p-3 pr-10"
              >
                <div className="absolute top-2 right-2">
                  <ActionMenu items={getActionItems(interview)} />
                </div>
                <div className="space-y-2.5">
                  <div>
                    <p className="text-sm font-medium text-foreground truncate pr-2">{interview.candidate}</p>
                    <p className="text-xs text-muted-foreground">{interview.role}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusVariant[interview.status]}>{interview.status}</Badge>
                    <Badge variant="outline">{interview.type}</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><User className="h-3 w-3" />{interview.interviewer}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{interview.date} at {interview.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidate</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Interviewer</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedInterviews.map((interview) => (
                  <TableRow key={interview.id}>
                    <TableCell>
                      <p className="whitespace-nowrap text-sm font-medium text-foreground" title={interview.candidate}>{interview.candidate}</p>
                    </TableCell>
                    <TableCell>
                      <span className="whitespace-nowrap text-sm text-muted-foreground">{interview.role}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{interview.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <span className="whitespace-nowrap text-sm text-muted-foreground">{interview.interviewer}</span>
                    </TableCell>
                    <TableCell>
                      <div className="whitespace-nowrap">
                        <p className="text-sm text-foreground">{interview.date}</p>
                        <p className="text-xs text-muted-foreground">{interview.time}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[interview.status]}>{interview.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <ActionMenu items={getActionItems(interview)} />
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
                {Math.min(page * pageSize, filteredInterviews.length)} of{" "}
                {filteredInterviews.length} results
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

      <ScheduleInterviewModal
        open={scheduleModalOpen}
        onOpenChange={setScheduleModalOpen}
        candidateName=""
        onSchedule={() => {}}
      />

      <ScheduleInterviewModal
        mode="edit"
        interviewData={editInterviewData}
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        onSchedule={() => {}}
      />

      <ConfirmationDialog
        open={cancelDialogOpen}
        onOpenChange={setCancelDialogOpen}
        title="Cancel Interview"
        description="Are you sure you want to cancel this interview? This action cannot be undone."
        confirmLabel="Cancel Interview"
        variant="destructive"
        onConfirm={handleCancelConfirm}
      />
    </div>
  );
}
