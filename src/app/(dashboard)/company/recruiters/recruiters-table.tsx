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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SearchInput } from "@/components/ui/search-input";
import { Filters, type FilterOption } from "@/components/ui/filters";
import { ActionMenu, type ActionMenuItem } from "@/components/ui/action-menu";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  SlidersHorizontal,
  ChevronDown,
  Users,
  Eye,
  Edit,
  Briefcase,
  Trash2,
  Clock,
} from "lucide-react";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { cn } from "@/lib/utils";
import { RecruiterDetailsDrawer } from "@/components/dashboard/recruiter-details-drawer";
import {
  EditRecruiterModal,
  type RecruiterData,
} from "@/components/edit-recruiter-modal";
import {
  AssignJobsModal,
  type AssignJobsRecruiter,
} from "@/components/assign-jobs-modal";
import {
  ChangeRecruiterRoleModal,
  type ChangeRoleRecruiter,
} from "@/components/change-recruiter-role-modal";
import {
  ChangeRecruiterStatusDialog,
  type ChangeStatusRecruiter,
} from "@/components/change-recruiter-status-dialog";

interface CompanyRecruiter {
  id: string;
  name: string;
  email: string;
  role: "Lead Recruiter" | "Senior Recruiter" | "Recruiter" | "Junior Recruiter";
  assignedJobs: number;
  status: "Active" | "Inactive" | "Pending";
  lastActive: string;
  initials: string;
}

const recruiters: CompanyRecruiter[] = [
  {
    id: "1",
    name: "Jane Smith",
    email: "jane.smith@atlas.com",
    role: "Lead Recruiter",
    assignedJobs: 12,
    status: "Active",
    lastActive: "2 hours ago",
    initials: "JS",
  },
  {
    id: "2",
    name: "Sarah Lee",
    email: "sarah.lee@atlas.com",
    role: "Senior Recruiter",
    assignedJobs: 8,
    status: "Active",
    lastActive: "1 day ago",
    initials: "SL",
  },
  {
    id: "3",
    name: "Mike Wilson",
    email: "mike.wilson@atlas.com",
    role: "Recruiter",
    assignedJobs: 5,
    status: "Active",
    lastActive: "3 hours ago",
    initials: "MW",
  },
  {
    id: "4",
    name: "Emily Chen",
    email: "emily.chen@atlas.com",
    role: "Recruiter",
    assignedJobs: 6,
    status: "Active",
    lastActive: "5 hours ago",
    initials: "EC",
  },
  {
    id: "5",
    name: "Tom Brown",
    email: "tom.brown@atlas.com",
    role: "Junior Recruiter",
    assignedJobs: 3,
    status: "Inactive",
    lastActive: "2 weeks ago",
    initials: "TB",
  },
  {
    id: "6",
    name: "Lisa Park",
    email: "lisa.park@atlas.com",
    role: "Senior Recruiter",
    assignedJobs: 10,
    status: "Active",
    lastActive: "1 hour ago",
    initials: "LP",
  },
  {
    id: "7",
    name: "Alex Kim",
    email: "alex.kim@atlas.com",
    role: "Recruiter",
    assignedJobs: 0,
    status: "Pending",
    lastActive: "N/A",
    initials: "AK",
  },
  {
    id: "8",
    name: "Rachel Green",
    email: "rachel.green@atlas.com",
    role: "Lead Recruiter",
    assignedJobs: 15,
    status: "Active",
    lastActive: "30 minutes ago",
    initials: "RG",
  },
  {
    id: "9",
    name: "David Lee",
    email: "david.lee@atlas.com",
    role: "Junior Recruiter",
    assignedJobs: 2,
    status: "Active",
    lastActive: "6 hours ago",
    initials: "DL",
  },
  {
    id: "10",
    name: "Nina Patel",
    email: "nina.patel@atlas.com",
    role: "Recruiter",
    assignedJobs: 7,
    status: "Active",
    lastActive: "4 hours ago",
    initials: "NP",
  },
  {
    id: "11",
    name: "Chris Wang",
    email: "chris.wang@atlas.com",
    role: "Senior Recruiter",
    assignedJobs: 9,
    status: "Active",
    lastActive: "2 days ago",
    initials: "CW",
  },
  {
    id: "12",
    name: "Sophia Lopez",
    email: "sophia.lopez@atlas.com",
    role: "Recruiter",
    assignedJobs: 4,
    status: "Inactive",
    lastActive: "1 month ago",
    initials: "SL2",
  },
];

const roleColors: Record<string, string> = {
  "Lead Recruiter": "bg-primary/10 text-primary",
  "Senior Recruiter": "bg-violet-soft text-violet-deep",
  Recruiter: "bg-success/10 text-success",
  "Junior Recruiter": "bg-cyan-soft text-cyan-deep",
};

const statusColors: Record<string, string> = {
  Active: "bg-success/10 text-success",
  Inactive: "bg-muted text-muted-foreground",
  Pending: "bg-warning/10 text-warning",
};

const roleOptions = ["Lead Recruiter", "Senior Recruiter", "Recruiter", "Junior Recruiter"];
const statusOptions = ["Active", "Inactive", "Pending"];

const PAGE_SIZE = 8;

export function RecruiterTable() {
  const [search, setSearch] = useState("");
  const [activeRoleFilters, setActiveRoleFilters] = useState<string[]>([]);
  const [activeStatusFilters, setActiveStatusFilters] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedRecruiterId, setSelectedRecruiterId] = useState<string | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingRecruiter, setEditingRecruiter] = useState<RecruiterData | null>(null);
  const [assignJobsOpen, setAssignJobsOpen] = useState(false);
  const [assignJobsRecruiter, setAssignJobsRecruiter] = useState<AssignJobsRecruiter | null>(null);
  const [changeRoleOpen, setChangeRoleOpen] = useState(false);
  const [changeRoleRecruiter, setChangeRoleRecruiter] = useState<ChangeRoleRecruiter | null>(null);
  const [changeStatusOpen, setChangeStatusOpen] = useState(false);
  const [changeStatusRecruiter, setChangeStatusRecruiter] = useState<ChangeStatusRecruiter | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deletingRecruiter, setDeletingRecruiter] = useState<CompanyRecruiter | null>(null);

  const handleRoleToggle = (role: string) => {
    setActiveRoleFilters((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
    setPage(1);
  };

  const handleStatusToggle = (status: string) => {
    setActiveStatusFilters((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
    setPage(1);
  };

  const handleRemoveFilter = (value: string) => {
    setActiveRoleFilters((prev) => prev.filter((r) => r !== value));
    setActiveStatusFilters((prev) => prev.filter((s) => s !== value));
    setPage(1);
  };

  const handleClearAll = () => {
    setActiveRoleFilters([]);
    setActiveStatusFilters([]);
    setPage(1);
  };

  const filterBadges: FilterOption[] = [
    ...activeRoleFilters.map((r) => ({ label: r, value: r })),
    ...activeStatusFilters.map((s) => ({ label: s, value: s })),
  ];

  const filteredRecruiters = useMemo(() => {
    return recruiters.filter((recruiter) => {
      const matchesSearch =
        !search ||
        recruiter.name.toLowerCase().includes(search.toLowerCase()) ||
        recruiter.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        activeRoleFilters.length === 0 || activeRoleFilters.includes(recruiter.role);

      const matchesStatus =
        activeStatusFilters.length === 0 || activeStatusFilters.includes(recruiter.status);

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [search, activeRoleFilters, activeStatusFilters]);

  const totalPages = Math.ceil(filteredRecruiters.length / PAGE_SIZE);
  const paginatedRecruiters = filteredRecruiters.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const getActionItems = (recruiter: CompanyRecruiter): ActionMenuItem[] => [
    {
      label: "View Details",
      icon: Eye,
      onClick: () => {
        setSelectedRecruiterId(recruiter.id);
        setDrawerOpen(true);
      },
    },
    {
      label: "Edit Recruiter",
      icon: Edit,
      onClick: () => {
        setEditingRecruiter({
          id: recruiter.id,
          fullName: recruiter.name,
          email: recruiter.email,
          role: recruiter.role.toLowerCase().replace(/ /g, "-").replace("lead-recruiter", "lead").replace("senior-recruiter", "senior").replace("junior-recruiter", "junior"),
          department: "engineering",
          jobIds: [],
          status: recruiter.status.toLowerCase(),
        });
        setEditModalOpen(true);
      },
    },
    {
      label: "Assign Jobs",
      icon: Briefcase,
      onClick: () => {
        setAssignJobsRecruiter({
          id: recruiter.id,
          name: recruiter.name,
          jobIds: [],
        });
        setAssignJobsOpen(true);
      },
    },
    {
      label: "Change Role",
      icon: Edit,
      onClick: () => {
        setChangeRoleRecruiter({
          id: recruiter.id,
          name: recruiter.name,
          currentRole: recruiter.role,
        });
        setChangeRoleOpen(true);
      },
    },
    {
      label: "Change Status",
      icon: Clock,
      onClick: () => {
        setChangeStatusRecruiter({
          id: recruiter.id,
          name: recruiter.name,
          currentStatus: recruiter.status,
        });
        setChangeStatusOpen(true);
      },
    },
    {
      label: "Delete Recruiter",
      icon: Trash2,
      onClick: () => {
        setDeletingRecruiter(recruiter);
        setDeleteConfirmOpen(true);
      },
      destructive: true,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput
          placeholder="Search recruiters..."
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          className="w-full sm:max-w-sm sm:flex-1"
        />

        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  className="min-h-11 gap-1.5 px-3 sm:min-h-8 sm:px-2.5"
                >
                  <SlidersHorizontal className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  <span className="sm:hidden">Role</span>
                  <span className="hidden sm:inline">Role</span>
                  <ChevronDown className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Filter by role</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {roleOptions.map((role) => (
                <DropdownMenuItem key={role} onClick={() => handleRoleToggle(role)}>
                  <span
                    className={cn(
                      "mr-1.5 inline-block h-2 w-2 rounded-full",
                      activeRoleFilters.includes(role)
                        ? "bg-primary"
                        : "bg-muted-foreground/30"
                    )}
                  />
                  {role}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  className="min-h-11 gap-1.5 px-3 sm:min-h-8 sm:px-2.5"
                >
                  <SlidersHorizontal className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  <span className="sm:hidden">Status</span>
                  <span className="hidden sm:inline">Status</span>
                  <ChevronDown className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {statusOptions.map((status) => (
                <DropdownMenuItem key={status} onClick={() => handleStatusToggle(status)}>
                  <span
                    className={cn(
                      "mr-1.5 inline-block h-2 w-2 rounded-full",
                      activeStatusFilters.includes(status)
                        ? "bg-primary"
                        : "bg-muted-foreground/30"
                    )}
                  />
                  {status}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Filters
        filters={filterBadges}
        onRemove={handleRemoveFilter}
        onClearAll={handleClearAll}
      />

      {filteredRecruiters.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No recruiters found"
          description={
            search || filterBadges.length > 0
              ? "Try adjusting your search or filter criteria."
              : "Get started by inviting your first recruiter to the team."
          }
          action={
            search || filterBadges.length > 0 ? (
              <Button variant="outline" onClick={handleClearAll}>
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          {/* Mobile: Card layout */}
          <div className="space-y-3 md:hidden">
            {paginatedRecruiters.map((recruiter) => (
              <div
                key={recruiter.id}
                className="rounded-lg border border-border bg-card p-3"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar size="sm">
                      <AvatarFallback>{recruiter.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {recruiter.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {recruiter.email}
                      </p>
                    </div>
                  </div>
                  <div onClick={(e) => e.stopPropagation()}>
                    <ActionMenu items={getActionItems(recruiter)} />
                  </div>
                </div>

                <div className="ml-8.5 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
                        roleColors[recruiter.role]
                      )}
                    >
                      {recruiter.role}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
                        statusColors[recruiter.status]
                      )}
                    >
                      {recruiter.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-3 w-3" />
                      {recruiter.assignedJobs} jobs
                    </span>
                    <span className="text-border">|</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {recruiter.lastActive}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: Table layout */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Recruiter</TableHead>
                  <TableHead className="hidden lg:table-cell">Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="hidden xl:table-cell">Assigned Jobs</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden xl:table-cell">Last Active</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedRecruiters.map((recruiter) => (
                  <TableRow
                    key={recruiter.id}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar size="sm">
                          <AvatarFallback>{recruiter.initials}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium text-foreground">
                          {recruiter.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <span className="text-sm text-muted-foreground">
                        {recruiter.email}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
                          roleColors[recruiter.role]
                        )}
                      >
                        {recruiter.role}
                      </span>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">
                          {recruiter.assignedJobs}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
                          statusColors[recruiter.status]
                        )}
                      >
                        {recruiter.status}
                      </span>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {recruiter.lastActive}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div onClick={(e) => e.stopPropagation()}>
                        <ActionMenu items={getActionItems(recruiter)} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between sm:gap-4">
              <p className="hidden text-center text-xs text-muted-foreground sm:block sm:text-left sm:text-sm">
                Showing {(page - 1) * PAGE_SIZE + 1} to{" "}
                {Math.min(page * PAGE_SIZE, filteredRecruiters.length)} of{" "}
                {filteredRecruiters.length} recruiters
              </p>
              <p className="text-xs text-muted-foreground sm:hidden">
                {(page - 1) * PAGE_SIZE + 1}–
                {Math.min(page * PAGE_SIZE, filteredRecruiters.length)} of{" "}
                {filteredRecruiters.length}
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

      <RecruiterDetailsDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        recruiterId={selectedRecruiterId ?? undefined}
      />

      <EditRecruiterModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        recruiter={editingRecruiter ?? undefined}
      />

      <AssignJobsModal
        open={assignJobsOpen}
        onOpenChange={setAssignJobsOpen}
        recruiter={assignJobsRecruiter ?? undefined}
      />

      <ChangeRecruiterRoleModal
        open={changeRoleOpen}
        onOpenChange={setChangeRoleOpen}
        recruiter={changeRoleRecruiter ?? undefined}
      />

      <ChangeRecruiterStatusDialog
        open={changeStatusOpen}
        onOpenChange={setChangeStatusOpen}
        recruiter={changeStatusRecruiter ?? undefined}
      />

      <ConfirmationDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        title="Delete Recruiter"
        description={`Are you sure you want to delete ${deletingRecruiter?.name ?? ""}? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="destructive"
        onConfirm={() => {
          setDeleteConfirmOpen(false);
          setDeletingRecruiter(null);
        }}
        onCancel={() => {
          setDeletingRecruiter(null);
        }}
      />
    </div>
  );
}
