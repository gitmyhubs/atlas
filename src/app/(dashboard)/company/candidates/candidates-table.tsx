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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SearchInput } from "@/components/ui/search-input";
import { Filters, type FilterOption } from "@/components/ui/filters";
import { ActionMenu } from "@/components/ui/action-menu";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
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
import { MoveCandidateStageDialog, type Stage, STAGES, stageVariant } from "@/components/move-candidate-stage-dialog";
import { ScheduleInterviewModal } from "@/components/schedule-interview-modal";
import { cn } from "@/lib/utils";
import {
  ChevronDown,
  Eye,
  ArrowRight,
  Calendar,
  Download,
  XCircle,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";

interface Candidate {
  id: string;
  name: string;
  email: string;
  initials: string;
  appliedJob: string;
  experience: string;
  assessmentScore: number | null;
  interviewStatus: string;
  applicationStage: string;
  appliedDate: string;
}

const jobOptions = [
  "Senior Frontend Engineer",
  "Product Manager",
  "DevOps Engineer",
  "UX Designer",
  "Backend Developer",
  "Data Analyst",
  "Lead iOS Developer",
  "Marketing Manager",
  "Junior React Developer",
  "QA Engineer",
];

const experienceOptions = ["Entry", "Mid", "Senior", "Lead"];

const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Score (High-Low)", value: "score_desc" },
  { label: "Score (Low-High)", value: "score_asc" },
  { label: "Name (A-Z)", value: "name_asc" },
  { label: "Name (Z-A)", value: "name_desc" },
];

const initialCandidates: Candidate[] = [
  { id: "1", name: "Sarah Chen", email: "sarah.chen@email.com", initials: "SC", appliedJob: "Senior Frontend Engineer", experience: "Senior", assessmentScore: 92, interviewStatus: "Completed", applicationStage: "Interview", appliedDate: "Jul 15, 2026" },
  { id: "2", name: "Marcus Johnson", email: "marcus.j@email.com", initials: "MJ", appliedJob: "Product Manager", experience: "Senior", assessmentScore: 88, interviewStatus: "Scheduled", applicationStage: "Screening", appliedDate: "Jul 18, 2026" },
  { id: "3", name: "Priya Patel", email: "priya.p@email.com", initials: "PP", appliedJob: "DevOps Engineer", experience: "Mid", assessmentScore: 85, interviewStatus: "Pending", applicationStage: "Assessment", appliedDate: "Jul 12, 2026" },
  { id: "4", name: "Jordan Lee", email: "jordan.l@email.com", initials: "JL", appliedJob: "UX Designer", experience: "Mid", assessmentScore: null, interviewStatus: "Not Started", applicationStage: "Applied", appliedDate: "Jul 20, 2026" },
  { id: "5", name: "Alex Kim", email: "alex.k@email.com", initials: "AK", appliedJob: "Backend Developer", experience: "Senior", assessmentScore: 78, interviewStatus: "Completed", applicationStage: "Offer", appliedDate: "Jun 28, 2026" },
  { id: "6", name: "Emily Rodriguez", email: "emily.r@email.com", initials: "ER", appliedJob: "Data Analyst", experience: "Entry", assessmentScore: 91, interviewStatus: "Completed", applicationStage: "Hired", appliedDate: "Jun 10, 2026" },
  { id: "7", name: "David Nguyen", email: "david.n@email.com", initials: "DN", appliedJob: "Lead iOS Developer", experience: "Lead", assessmentScore: 95, interviewStatus: "Completed", applicationStage: "Interview", appliedDate: "Jul 5, 2026" },
  { id: "8", name: "Sophia Martinez", email: "sophia.m@email.com", initials: "SM", appliedJob: "Marketing Manager", experience: "Senior", assessmentScore: 82, interviewStatus: "Scheduled", applicationStage: "Screening", appliedDate: "Jul 19, 2026" },
  { id: "9", name: "James Wilson", email: "james.w@email.com", initials: "JW", appliedJob: "Junior React Developer", experience: "Entry", assessmentScore: 74, interviewStatus: "Not Started", applicationStage: "Applied", appliedDate: "Jul 21, 2026" },
  { id: "10", name: "Olivia Brown", email: "olivia.b@email.com", initials: "OB", appliedJob: "QA Engineer", experience: "Mid", assessmentScore: 88, interviewStatus: "Completed", applicationStage: "Rejected", appliedDate: "Jun 22, 2026" },
  { id: "11", name: "Ethan Davis", email: "ethan.d@email.com", initials: "ED", appliedJob: "Senior Frontend Engineer", experience: "Senior", assessmentScore: 90, interviewStatus: "Completed", applicationStage: "Offer", appliedDate: "Jul 1, 2026" },
  { id: "12", name: "Ava Thompson", email: "ava.t@email.com", initials: "AT", appliedJob: "DevOps Engineer", experience: "Mid", assessmentScore: null, interviewStatus: "Not Started", applicationStage: "Applied", appliedDate: "Jul 22, 2026" },
  { id: "13", name: "Liam Garcia", email: "liam.g@email.com", initials: "LG", appliedJob: "UX Designer", experience: "Senior", assessmentScore: 87, interviewStatus: "Pending", applicationStage: "Assessment", appliedDate: "Jul 14, 2026" },
  { id: "14", name: "Mia Anderson", email: "mia.a@email.com", initials: "MA", appliedJob: "Backend Developer", experience: "Mid", assessmentScore: 79, interviewStatus: "Scheduled", applicationStage: "Screening", appliedDate: "Jul 17, 2026" },
  { id: "15", name: "Noah Taylor", email: "noah.t@email.com", initials: "NT", appliedJob: "Data Analyst", experience: "Entry", assessmentScore: 93, interviewStatus: "Completed", applicationStage: "Hired", appliedDate: "Jun 5, 2026" },
  { id: "16", name: "Isabella White", email: "isabella.w@email.com", initials: "IW", appliedJob: "Product Manager", experience: "Senior", assessmentScore: 86, interviewStatus: "Completed", applicationStage: "Interview", appliedDate: "Jul 8, 2026" },
  { id: "17", name: "William Harris", email: "william.h@email.com", initials: "WH", appliedJob: "Marketing Manager", experience: "Mid", assessmentScore: null, interviewStatus: "Not Started", applicationStage: "Applied", appliedDate: "Jul 20, 2026" },
  { id: "18", name: "Charlotte Clark", email: "charlotte.c@email.com", initials: "CC", appliedJob: "Junior React Developer", experience: "Entry", assessmentScore: 81, interviewStatus: "Pending", applicationStage: "Assessment", appliedDate: "Jul 11, 2026" },
  { id: "19", name: "Benjamin Lewis", email: "benjamin.l@email.com", initials: "BL", appliedJob: "Lead iOS Developer", experience: "Lead", assessmentScore: 94, interviewStatus: "Completed", applicationStage: "Offer", appliedDate: "Jun 30, 2026" },
  { id: "20", name: "Amelia Robinson", email: "amelia.r@email.com", initials: "AR", appliedJob: "QA Engineer", experience: "Entry", assessmentScore: 76, interviewStatus: "Scheduled", applicationStage: "Screening", appliedDate: "Jul 16, 2026" },
  { id: "21", name: "Lucas Hall", email: "lucas.h@email.com", initials: "LH", appliedJob: "Senior Frontend Engineer", experience: "Senior", assessmentScore: 89, interviewStatus: "Completed", applicationStage: "Hired", appliedDate: "May 28, 2026" },
  { id: "22", name: "Evelyn Young", email: "evelyn.y@email.com", initials: "EY", appliedJob: "DevOps Engineer", experience: "Senior", assessmentScore: 83, interviewStatus: "Completed", applicationStage: "Rejected", appliedDate: "Jun 18, 2026" },
];

export function CandidatesTable() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [stageFilter, setStageFilter] = useState("");
  const [jobFilter, setJobFilter] = useState("");
  const [experienceFilter, setExperienceFilter] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);

  const [moveStageDialogOpen, setMoveStageDialogOpen] = useState(false);
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  const pageSize = 10;

  const activeFilters = useMemo(() => {
    const filters: FilterOption[] = [];
    if (stageFilter) filters.push({ label: `Stage: ${stageFilter}`, value: `stage:${stageFilter}` });
    if (jobFilter) filters.push({ label: `Job: ${jobFilter}`, value: `job:${jobFilter}` });
    if (experienceFilter) filters.push({ label: `Experience: ${experienceFilter}`, value: `exp:${experienceFilter}` });
    return filters;
  }, [stageFilter, jobFilter, experienceFilter]);

  const filteredCandidates = useMemo(() => {
    let result = [...initialCandidates];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.appliedJob.toLowerCase().includes(q)
      );
    }

    if (stageFilter) result = result.filter((c) => c.applicationStage === stageFilter);
    if (jobFilter) result = result.filter((c) => c.appliedJob === jobFilter);
    if (experienceFilter) result = result.filter((c) => c.experience === experienceFilter);

    result.sort((a, b) => {
      switch (sortBy) {
        case "newest": return new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime();
        case "oldest": return new Date(a.appliedDate).getTime() - new Date(b.appliedDate).getTime();
        case "score_desc": return (b.assessmentScore ?? -1) - (a.assessmentScore ?? -1);
        case "score_asc": return (a.assessmentScore ?? 999) - (b.assessmentScore ?? 999);
        case "name_asc": return a.name.localeCompare(b.name);
        case "name_desc": return b.name.localeCompare(a.name);
        default: return 0;
      }
    });

    return result;
  }, [searchQuery, stageFilter, jobFilter, experienceFilter, sortBy]);

  const totalPages = Math.ceil(filteredCandidates.length / pageSize);
  const paginatedCandidates = filteredCandidates.slice((page - 1) * pageSize, page * pageSize);

  const resetFilters = () => {
    setSearchQuery("");
    setStageFilter("");
    setJobFilter("");
    setExperienceFilter("");
    setSortBy("newest");
    setPage(1);
  };

  const handleRemoveFilter = (value: string) => {
    const [type] = value.split(":");
    switch (type) {
      case "stage": setStageFilter(""); break;
      case "job": setJobFilter(""); break;
      case "exp": setExperienceFilter(""); break;
    }
    setPage(1);
  };

  const handleFilterChange =
    (setter: (v: string) => void) => (value: string) => {
      setter(value);
      setPage(1);
    };

  const handleViewProfile = (candidate: Candidate) => {
    router.push(`/company/candidates/${candidate.id}`);
  };

  const handleMoveStage = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setMoveStageDialogOpen(true);
  };

  const handleScheduleInterview = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setScheduleDialogOpen(true);
  };

  const handleDownloadResume = () => {
  };

  const handleReject = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setRejectDialogOpen(true);
  };

  const confirmMoveStage = () => {
    setMoveStageDialogOpen(false);
    setSelectedCandidate(null);
  };

  const confirmSchedule = () => {
    setScheduleDialogOpen(false);
    setSelectedCandidate(null);
  };

  const confirmReject = () => {
    setRejectDialogOpen(false);
    setSelectedCandidate(null);
  };

  const selectedSortLabel = sortOptions.find((o) => o.value === sortBy)?.label ?? "Newest";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          placeholder="Search Candidate..."
          value={searchQuery}
          onChange={(v) => { setSearchQuery(v); setPage(1); }}
          className="w-full sm:max-w-72"
        />
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="group" aria-label="Candidate filters">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size={undefined} className="gap-1 h-8 sm:h-7 px-2 sm:px-2.5 text-xs sm:text-[0.8rem]" />}
            >
              <span className="truncate max-w-20 sm:max-w-none">Stage{stageFilter ? `: ${stageFilter}` : ""}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={stageFilter}
                onValueChange={handleFilterChange(setStageFilter)}
              >
                <DropdownMenuRadioItem value="">All Stages</DropdownMenuRadioItem>
                {STAGES.map((option) => (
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
              <span className="truncate max-w-20 sm:max-w-none">Job{jobFilter ? `: ${jobFilter}` : ""}</span>
              <ChevronDown className="h-3 w-3 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={jobFilter}
                onValueChange={handleFilterChange(setJobFilter)}
              >
                <DropdownMenuRadioItem value="">All Jobs</DropdownMenuRadioItem>
                {jobOptions.map((option) => (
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
              Clear Filters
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

      {filteredCandidates.length === 0 ? (
        <EmptyState
          icon={
            searchQuery
              ? Search
              : activeFilters.length > 0
                ? SlidersHorizontal
                : Users
          }
          title={
            searchQuery
              ? "No search results"
              : activeFilters.length > 0
                ? "No matching candidates"
                : "No candidates yet"
          }
          description={
            searchQuery
              ? "Try adjusting your search terms to find what you are looking for."
              : activeFilters.length > 0
                ? "Try adjusting your filter criteria or clear all filters to see all candidates."
                : "Candidates will appear here once they apply to your job listings."
          }
          action={
            activeFilters.length > 0 ? (
              <Button variant="outline" onClick={resetFilters}>
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          {/* Mobile: Card layout */}
          <div className="space-y-3 md:hidden">
            {paginatedCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="relative rounded-lg border border-border bg-card p-3 pr-12"
              >
                <div className="absolute top-2 right-1">
                  <ActionMenu
                    items={[
                      { label: "View Profile", icon: Eye, onClick: () => handleViewProfile(candidate) },
                      { label: "Move Stage", icon: ArrowRight, onClick: () => handleMoveStage(candidate) },
                      { label: "Schedule Interview", icon: Calendar, onClick: () => handleScheduleInterview(candidate) },
                      { label: "Download Resume", icon: Download, onClick: () => handleDownloadResume() },
                      { label: "Reject", icon: XCircle, onClick: () => handleReject(candidate), destructive: true },
                    ]}
                  />
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3">
                    <Avatar size="sm">
                      <AvatarFallback>{candidate.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">{candidate.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{candidate.email}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <Badge variant={stageVariant[candidate.applicationStage]}>{candidate.applicationStage}</Badge>
                    <span className="text-xs text-muted-foreground">{candidate.appliedJob}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span>{candidate.experience}</span>
                    {candidate.assessmentScore !== null && (
                      <span>Score: {candidate.assessmentScore}%</span>
                    )}
                    <span>Interview: {candidate.interviewStatus}</span>
                    <span>Applied: {candidate.appliedDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet: Table layout */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-border">
            <Table className="min-w-7xl sm:min-w-340">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-0 sm:w-auto">Candidate</TableHead>
                  <TableHead className="w-0 sm:w-auto">Applied Job</TableHead>
                  <TableHead className="w-0 sm:w-auto">Experience</TableHead>
                  <TableHead className="w-0 sm:w-auto">Assessment Score</TableHead>
                  <TableHead className="w-0 sm:w-auto">Interview Status</TableHead>
                  <TableHead className="w-0 sm:w-auto">Application Stage</TableHead>
                  <TableHead className="w-0 sm:w-auto">Applied Date</TableHead>
                  <TableHead className="w-0 text-right sm:w-auto">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedCandidates.map((candidate) => (
                  <TableRow key={candidate.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar size="sm">
                          <AvatarFallback>{candidate.initials}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{candidate.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{candidate.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{candidate.appliedJob}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{candidate.experience}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      {candidate.assessmentScore !== null ? (
                        <span className="text-sm tabular-nums text-foreground">{candidate.assessmentScore}%</span>
                      ) : (
                        <span className="text-sm text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{candidate.interviewStatus}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <Badge variant={stageVariant[candidate.applicationStage]}>{candidate.applicationStage}</Badge>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{candidate.appliedDate}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-right">
                      <ActionMenu
                        items={[
                          { label: "View Profile", icon: Eye, onClick: () => handleViewProfile(candidate) },
                          { label: "Move Stage", icon: ArrowRight, onClick: () => handleMoveStage(candidate) },
                          { label: "Schedule Interview", icon: Calendar, onClick: () => handleScheduleInterview(candidate) },
                      { label: "Download Resume", icon: Download, onClick: () => handleDownloadResume() },
                          { label: "Reject", icon: XCircle, onClick: () => handleReject(candidate), destructive: true },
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
                {Math.min(page * pageSize, filteredCandidates.length)} of{" "}
                {filteredCandidates.length} results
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

      {/* Move Stage Dialog */}
      {selectedCandidate && (
        <MoveCandidateStageDialog
          open={moveStageDialogOpen}
          onOpenChange={setMoveStageDialogOpen}
          candidateName={selectedCandidate.name}
          currentStage={selectedCandidate.applicationStage as Stage}
          onSave={confirmMoveStage}
        />
      )}

      {/* Schedule Interview Dialog */}
      {selectedCandidate && (
        <ScheduleInterviewModal
          open={scheduleDialogOpen}
          onOpenChange={setScheduleDialogOpen}
          candidateName={selectedCandidate.name}
          onSchedule={confirmSchedule}
        />
      )}

      {/* Reject Confirmation Dialog */}
      <ConfirmationDialog
        open={rejectDialogOpen}
        onOpenChange={setRejectDialogOpen}
        title="Reject Candidate"
        description={
          selectedCandidate
            ? `Are you sure you want to reject ${selectedCandidate.name}? This action cannot be undone.`
            : ""
        }
        confirmLabel="Reject"
        variant="destructive"
        onConfirm={confirmReject}
      />
    </div>
  );
}
