"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/ui/page-header";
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
  Plus,
  SlidersHorizontal,
  ChevronDown,
  Users,
  Mail,
  Edit,
  Trash2,
  UserCheck,
  UserX,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Recruiter {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Senior Recruiter" | "Recruiter" | "Junior Recruiter" | "Lead Recruiter";
  specialization: string;
  status: "Active" | "Inactive" | "Pending";
  joined: string;
  candidates: number;
  hireRate: number;
  initials: string;
}

const recruiters: Recruiter[] = [
  {
    id: "1",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+1 (555) 123-4567",
    role: "Lead Recruiter",
    specialization: "Engineering",
    status: "Active",
    joined: "Jan 2024",
    candidates: 48,
    hireRate: 85,
    initials: "JS",
  },
  {
    id: "2",
    name: "Sarah Lee",
    email: "sarah@example.com",
    phone: "+1 (555) 234-5678",
    role: "Senior Recruiter",
    specialization: "Product & Design",
    status: "Active",
    joined: "Mar 2024",
    candidates: 36,
    hireRate: 78,
    initials: "SL",
  },
  {
    id: "3",
    name: "Mike Wilson",
    email: "mike@example.com",
    phone: "+1 (555) 345-6789",
    role: "Recruiter",
    specialization: "Engineering",
    status: "Active",
    joined: "Jun 2024",
    candidates: 24,
    hireRate: 72,
    initials: "MW",
  },
  {
    id: "4",
    name: "Emily Chen",
    email: "emily@example.com",
    phone: "+1 (555) 456-7890",
    role: "Recruiter",
    specialization: "Sales & Marketing",
    status: "Active",
    joined: "Aug 2024",
    candidates: 19,
    hireRate: 68,
    initials: "EC",
  },
  {
    id: "5",
    name: "Tom Brown",
    email: "tom@example.com",
    phone: "+1 (555) 567-8901",
    role: "Junior Recruiter",
    specialization: "Operations",
    status: "Inactive",
    joined: "Oct 2024",
    candidates: 12,
    hireRate: 55,
    initials: "TB",
  },
  {
    id: "6",
    name: "Lisa Park",
    email: "lisa@example.com",
    phone: "+1 (555) 678-9012",
    role: "Senior Recruiter",
    specialization: "Engineering",
    status: "Active",
    joined: "Feb 2024",
    candidates: 41,
    hireRate: 82,
    initials: "LP",
  },
  {
    id: "7",
    name: "Alex Kim",
    email: "alex@example.com",
    phone: "+1 (555) 789-0123",
    role: "Recruiter",
    specialization: "Product & Design",
    status: "Pending",
    joined: "Nov 2024",
    candidates: 0,
    hireRate: 0,
    initials: "AK",
  },
  {
    id: "8",
    name: "Rachel Green",
    email: "rachel@example.com",
    phone: "+1 (555) 890-1234",
    role: "Lead Recruiter",
    specialization: "Sales & Marketing",
    status: "Active",
    joined: "Jan 2024",
    candidates: 52,
    hireRate: 88,
    initials: "RG",
  },
  {
    id: "9",
    name: "David Lee",
    email: "david@example.com",
    phone: "+1 (555) 901-2345",
    role: "Junior Recruiter",
    specialization: "Engineering",
    status: "Active",
    joined: "Sep 2024",
    candidates: 8,
    hireRate: 62,
    initials: "DL",
  },
  {
    id: "10",
    name: "Nina Patel",
    email: "nina@example.com",
    phone: "+1 (555) 012-3456",
    role: "Recruiter",
    specialization: "Operations",
    status: "Active",
    joined: "Apr 2024",
    candidates: 27,
    hireRate: 74,
    initials: "NP",
  },
  {
    id: "11",
    name: "Chris Wang",
    email: "chris@example.com",
    phone: "+1 (555) 111-2222",
    role: "Senior Recruiter",
    specialization: "Engineering",
    status: "Active",
    joined: "May 2024",
    candidates: 39,
    hireRate: 80,
    initials: "CW",
  },
  {
    id: "12",
    name: "Sophia Lopez",
    email: "sophia@example.com",
    phone: "+1 (555) 333-4444",
    role: "Recruiter",
    specialization: "Product & Design",
    status: "Inactive",
    joined: "Jul 2024",
    candidates: 15,
    hireRate: 58,
    initials: "SL",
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

export default function RecruitersPage() {
  const [search, setSearch] = useState("");
  const [activeRoleFilters, setActiveRoleFilters] = useState<string[]>([]);
  const [activeStatusFilters, setActiveStatusFilters] = useState<string[]>([]);
  const [page, setPage] = useState(1);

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
        recruiter.email.toLowerCase().includes(search.toLowerCase()) ||
        recruiter.specialization.toLowerCase().includes(search.toLowerCase());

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

  const getActionItems = (recruiter: Recruiter): ActionMenuItem[] => [
    { label: "View Profile", icon: ExternalLink, onClick: () => {} },
    { label: "Edit", icon: Edit, onClick: () => {} },
    { label: "Send Message", icon: Mail, onClick: () => {} },
    ...(recruiter.status === "Active"
      ? [{ label: "Deactivate", icon: UserX, onClick: () => {}, destructive: true }]
      : [{ label: "Activate", icon: UserCheck, onClick: () => {} }]),
    { label: "Remove", icon: Trash2, onClick: () => {}, destructive: true },
  ];

  return (
    <div className="min-w-0 space-y-4 sm:space-y-6">
      <PageHeader
        title="Recruiters"
        description="Manage your recruiting team members and their assignments."
        action={
          <Button className="min-h-11 sm:min-h-0">
            <Plus className="h-4 w-4 mr-1.5" />
            Invite Recruiter
          </Button>
        }
      />

      <div className="space-y-3">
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
      </div>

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
            ) : (
              <Button>
                <Plus className="h-4 w-4 mr-1.5" />
                Invite Recruiter
              </Button>
            )
          }
        />
      ) : (
        <>
          {/* Mobile: Card layout */}
          <div className="space-y-3 md:hidden">
            {paginatedRecruiters.map((recruiter) => (
              <div
                key={recruiter.id}
                className="rounded-lg border border-border bg-card p-3 transition-colors hover:bg-muted/30"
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
                  <ActionMenu items={getActionItems(recruiter)} />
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
                    <span>{recruiter.specialization}</span>
                    <span className="text-border">|</span>
                    <span>{recruiter.candidates} candidates</span>
                    <span className="text-border">|</span>
                    <span>{recruiter.hireRate}% hire rate</span>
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
                  <TableHead className="hidden lg:table-cell">Specialization</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="hidden xl:table-cell">Candidates</TableHead>
                  <TableHead className="hidden xl:table-cell">Hire Rate</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedRecruiters.map((recruiter) => (
                  <TableRow key={recruiter.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar size="sm">
                          <AvatarFallback>{recruiter.initials}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground">
                            {recruiter.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {recruiter.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <span className="text-sm text-muted-foreground">
                        {recruiter.specialization}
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
                      <span className="text-sm font-medium text-foreground">
                        {recruiter.candidates}
                      </span>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                      <span className="text-sm font-medium text-foreground">
                        {recruiter.hireRate}%
                      </span>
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
                    <TableCell className="text-right">
                      <ActionMenu items={getActionItems(recruiter)} />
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
    </div>
  );
}
