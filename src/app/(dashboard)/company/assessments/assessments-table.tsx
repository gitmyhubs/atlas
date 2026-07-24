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
import { cn } from "@/lib/utils";
import { AssignCandidatesModal } from "@/components/assign-candidates-modal";
import { CreateAssessmentModal, type AssessmentFormData } from "@/components/create-assessment-modal";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import {
  Eye,
  Pencil,
  UserPlus,
  BarChart3,
  Trash2,
  Search,
  SlidersHorizontal,
  ChevronDown,
  FileText,
  Clock,
  Users,
  TrendingUp,
} from "lucide-react";

interface Assessment {
  id: string;
  title: string;
  role: string;
  technology: string;
  difficulty: "Easy" | "Medium" | "Hard";
  duration: string;
  candidates: number;
  avgScore: number;
  status: "Active" | "Draft";
  created: string;
}

const initialAssessments: Assessment[] = [
  { id: "1", title: "Frontend Fundamentals", role: "Senior Frontend", technology: "React", difficulty: "Medium", duration: "60 min", candidates: 12, avgScore: 85, status: "Active", created: "1 week ago" },
  { id: "2", title: "React & TypeScript", role: "Full Stack Dev", technology: "TypeScript", difficulty: "Hard", duration: "90 min", candidates: 8, avgScore: 78, status: "Active", created: "2 weeks ago" },
  { id: "3", title: "System Design", role: "Backend Developer", technology: "System Design", difficulty: "Hard", duration: "120 min", candidates: 15, avgScore: 72, status: "Active", created: "3 weeks ago" },
  { id: "4", title: "Database Design", role: "DevOps Engineer", technology: "Database", difficulty: "Medium", duration: "60 min", candidates: 5, avgScore: 80, status: "Draft", created: "1 month ago" },
  { id: "5", title: "API Design Patterns", role: "Backend Developer", technology: "API Design", difficulty: "Medium", duration: "75 min", candidates: 0, avgScore: 0, status: "Draft", created: "2 months ago" },
  { id: "6", title: "Python Data Structures", role: "Data Engineer", technology: "Python", difficulty: "Easy", duration: "45 min", candidates: 10, avgScore: 91, status: "Active", created: "5 days ago" },
  { id: "7", title: "Node.js Fundamentals", role: "Full Stack Dev", technology: "Node.js", difficulty: "Medium", duration: "60 min", candidates: 7, avgScore: 69, status: "Active", created: "3 days ago" },
  { id: "8", title: "Java Spring Boot", role: "Backend Developer", technology: "Java", difficulty: "Hard", duration: "120 min", candidates: 3, avgScore: 88, status: "Draft", created: "3 months ago" },
  { id: "9", title: "CSS Layout Mastery", role: "Frontend Developer", technology: "CSS", difficulty: "Easy", duration: "30 min", candidates: 20, avgScore: 95, status: "Active", created: "1 day ago" },
  { id: "10", title: "Go Concurrency", role: "Backend Developer", technology: "Go", difficulty: "Hard", duration: "90 min", candidates: 4, avgScore: 65, status: "Draft", created: "1 week ago" },
];

const statusOptions = ["Active", "Draft"];
const technologyOptions = ["React", "TypeScript", "Node.js", "Python", "Java", "Go", "System Design", "Database", "API Design", "CSS"];
const difficultyOptions = ["Easy", "Medium", "Hard"];

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Active: "default",
  Draft: "secondary",
};

const difficultyVariant: Record<string, "default" | "secondary" | "destructive" | "outline" | "ghost"> = {
  Easy: "default",
  Medium: "secondary",
  Hard: "destructive",
};

export function AssessmentsTable() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [technologyFilter, setTechnologyFilter] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("");
  const [page, setPage] = useState(1);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedAssessmentTitle, setSelectedAssessmentTitle] = useState("");
  const [assessments, setAssessments] = useState<Assessment[]>(initialAssessments);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editAssessmentData, setEditAssessmentData] = useState<AssessmentFormData | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const pageSize = 10;

  const activeFilters = useMemo(() => {
    const filters: FilterOption[] = [];
    if (statusFilter) filters.push({ label: `Status: ${statusFilter}`, value: `status:${statusFilter}` });
    if (technologyFilter) filters.push({ label: `Tech: ${technologyFilter}`, value: `tech:${technologyFilter}` });
    if (difficultyFilter) filters.push({ label: `Difficulty: ${difficultyFilter}`, value: `diff:${difficultyFilter}` });
    return filters;
  }, [statusFilter, technologyFilter, difficultyFilter]);

  const filteredAssessments = useMemo(() => {
    let result = [...assessments];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.role.toLowerCase().includes(q) ||
          a.technology.toLowerCase().includes(q)
      );
    }

    if (statusFilter) result = result.filter((a) => a.status === statusFilter);
    if (technologyFilter) result = result.filter((a) => a.technology === technologyFilter);
    if (difficultyFilter) result = result.filter((a) => a.difficulty === difficultyFilter);

    return result;
  }, [assessments, searchQuery, statusFilter, technologyFilter, difficultyFilter]);

  const totalPages = Math.ceil(filteredAssessments.length / pageSize);
  const paginatedAssessments = filteredAssessments.slice((page - 1) * pageSize, page * pageSize);

  const resetFilters = () => {
    setSearchQuery("");
    setStatusFilter("");
    setTechnologyFilter("");
    setDifficultyFilter("");
    setPage(1);
  };

  const handleRemoveFilter = (value: string) => {
    const [type] = value.split(":");
    switch (type) {
      case "status": setStatusFilter(""); break;
      case "tech": setTechnologyFilter(""); break;
      case "diff": setDifficultyFilter(""); break;
    }
    setPage(1);
  };

  const handleFilterChange = (setter: (v: string) => void) => (value: string) => {
    setter(value);
    setPage(1);
  };

  const handleViewDetails = (id: string) => {
    router.push(`/company/assessments/${id}`);
  };

  const handleEdit = (assessment: Assessment) => {
    setEditAssessmentData({
      assessmentName: assessment.title,
      jobRole: assessment.role.toLowerCase().replace(/\s+/g, "-"),
      technology: assessment.technology,
      difficulty: assessment.difficulty.toLowerCase(),
      duration: assessment.duration,
      passingScore: "",
      assessmentType: "",
      instructions: "",
      status: assessment.status,
    });
    setEditDialogOpen(true);
  };

  const handleViewResults = (id: string) => {
    router.push(`/company/assessments/${id}/results`);
  };



  const handleDeleteClick = (id: string) => {
    setDeleteTargetId(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (deleteTargetId) {
      setAssessments((prev) => prev.filter((a) => a.id !== deleteTargetId));
      setDeleteTargetId(null);
      setDeleteDialogOpen(false);
    }
  };

  const getActionItems = (assessment: Assessment) => [
    { label: "View Details", icon: Eye, onClick: () => handleViewDetails(assessment.id) },
    { label: "Edit", icon: Pencil, onClick: () => handleEdit(assessment) },
    { label: "Assign Candidates", icon: UserPlus, onClick: () => { setSelectedAssessmentTitle(assessment.title); setAssignModalOpen(true); } },
    { label: "View Results", icon: BarChart3, onClick: () => handleViewResults(assessment.id) },
    { label: "Delete", icon: Trash2, destructive: true, onClick: () => handleDeleteClick(assessment.id) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          placeholder="Search assessments..."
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
              <span className="truncate max-w-20 sm:max-w-none">Tech{technologyFilter ? `: ${technologyFilter}` : ""}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={technologyFilter}
                onValueChange={handleFilterChange(setTechnologyFilter)}
              >
                <DropdownMenuRadioItem value="">All Technologies</DropdownMenuRadioItem>
                {technologyOptions.map((option) => (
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
              <span className="truncate max-w-20 sm:max-w-none">Level{difficultyFilter ? `: ${difficultyFilter}` : ""}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={difficultyFilter}
                onValueChange={handleFilterChange(setDifficultyFilter)}
              >
                <DropdownMenuRadioItem value="">All Difficulties</DropdownMenuRadioItem>
                {difficultyOptions.map((option) => (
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

      {filteredAssessments.length === 0 ? (
        <EmptyState
          icon={
            searchQuery
              ? Search
              : activeFilters.length > 0
                ? SlidersHorizontal
                : FileText
          }
          title={
            searchQuery
              ? "No search results"
              : activeFilters.length > 0
                ? "No matching assessments"
                : "No assessments yet"
          }
          description={
            searchQuery
              ? "Try adjusting your search terms to find what you are looking for."
              : activeFilters.length > 0
                ? "Try adjusting your filter criteria or clear all filters to see all assessments."
                : "Get started by creating your first assessment."
          }
        />
      ) : (
        <>
          <div className="space-y-3 md:hidden">
            {paginatedAssessments.map((assessment) => (
              <div
                key={assessment.id}
                className="relative rounded-lg border border-border bg-card p-3 pr-10"
              >
                <div className="absolute top-2 right-2">
                  <ActionMenu items={getActionItems(assessment)} />
                </div>
                <div className="space-y-2.5">
                  <div>
                    <p className="text-sm font-medium text-foreground truncate pr-2">{assessment.title}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusVariant[assessment.status]}>{assessment.status}</Badge>
                    <Badge variant={difficultyVariant[assessment.difficulty]}>{assessment.difficulty}</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><FileText className="h-3 w-3" />{assessment.role}</span>
                    <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3" />{assessment.technology}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{assessment.duration}</span>
                    <span className="flex items-center gap-1"><Users className="h-3 w-3" />{assessment.candidates} assigned</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      Score: {assessment.avgScore > 0 ? `${assessment.avgScore}%` : "\u2014"}
                    </span>
                    <span>Created {assessment.created}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-lg border border-border">
            <Table className="min-w-280 sm:min-w-7xl">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-0 sm:w-auto">Assessment Name</TableHead>
                  <TableHead className="w-0 sm:w-auto">Role</TableHead>
                  <TableHead className="w-0 sm:w-auto">Technology</TableHead>
                  <TableHead className="w-0 sm:w-auto">Difficulty</TableHead>
                  <TableHead className="w-0 sm:w-auto">Duration</TableHead>
                  <TableHead className="w-0 text-right sm:w-auto">Assigned Candidates</TableHead>
                  <TableHead className="w-0 text-right sm:w-auto">Average Score</TableHead>
                  <TableHead className="w-0 sm:w-auto">Status</TableHead>
                  <TableHead className="w-0 sm:w-auto">Created</TableHead>
                  <TableHead className="w-0 text-right sm:w-auto">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedAssessments.map((assessment) => (
                  <TableRow key={assessment.id}>
                    <TableCell className="max-w-40 sm:max-w-none">
                      <p className="truncate text-sm font-medium text-foreground" title={assessment.title}>{assessment.title}</p>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{assessment.role}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{assessment.technology}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <Badge variant={difficultyVariant[assessment.difficulty]}>{assessment.difficulty}</Badge>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{assessment.duration}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-right">
                      <span className="text-sm tabular-nums text-muted-foreground">{assessment.candidates}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-right">
                      <span className="text-sm font-medium text-foreground">
                        {assessment.avgScore > 0 ? `${assessment.avgScore}%` : "\u2014"}
                      </span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <Badge variant={statusVariant[assessment.status]}>{assessment.status}</Badge>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-xs text-muted-foreground">{assessment.created}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-right">
                      <ActionMenu items={getActionItems(assessment)} />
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
                {Math.min(page * pageSize, filteredAssessments.length)} of{" "}
                {filteredAssessments.length} results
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

      <AssignCandidatesModal
        open={assignModalOpen}
        onOpenChange={setAssignModalOpen}
        assessmentName={selectedAssessmentTitle}
        onAssign={() => {}}
      />

      <CreateAssessmentModal
        mode="edit"
        assessment={editAssessmentData}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
      />

      <ConfirmationDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Assessment"
        description="Are you sure you want to delete this assessment? This action cannot be undone."
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}