"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { SearchInput } from "@/components/ui/search-input";
import { Filters, type FilterOption } from "@/components/ui/filters";
import { ActionMenu, type ActionMenuItem } from "@/components/ui/action-menu";
import { EmptyState } from "@/components/ui/empty-state";
import {
  ConfirmationDialog,
} from "@/components/ui/confirmation-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  Building2,
  Edit,
  Trash2,
  Users,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Department {
  id: string;
  name: string;
  description: string;
  head: {
    name: string;
    initials: string;
  };
  recruiters: {
    name: string;
    initials: string;
  }[];
  recruiterCount: number;
  openPositions: number;
  status: "Active" | "Inactive";
}

const departments: Department[] = [
  {
    id: "1",
    name: "Engineering",
    description: "Software development, infrastructure, and technical operations.",
    head: { name: "Alex Kim", initials: "AK" },
    recruiters: [
      { name: "Jane Smith", initials: "JS" },
      { name: "Mike Wilson", initials: "MW" },
      { name: "Lisa Park", initials: "LP" },
    ],
    recruiterCount: 3,
    openPositions: 5,
    status: "Active",
  },
  {
    id: "2",
    name: "Product",
    description: "Product management, strategy, and roadmap planning.",
    head: { name: "Sarah Lee", initials: "SL" },
    recruiters: [
      { name: "Emily Chen", initials: "EC" },
    ],
    recruiterCount: 1,
    openPositions: 2,
    status: "Active",
  },
  {
    id: "3",
    name: "Design",
    description: "UX/UI design, brand identity, and visual systems.",
    head: { name: "Rachel Green", initials: "RG" },
    recruiters: [
      { name: "Alex Kim", initials: "AK" },
      { name: "Sophia Lopez", initials: "SL" },
    ],
    recruiterCount: 2,
    openPositions: 1,
    status: "Active",
  },
  {
    id: "4",
    name: "Data Science",
    description: "Analytics, machine learning, and data infrastructure.",
    head: { name: "David Lee", initials: "DL" },
    recruiters: [
      { name: "Nina Patel", initials: "NP" },
    ],
    recruiterCount: 1,
    openPositions: 3,
    status: "Active",
  },
  {
    id: "5",
    name: "Marketing",
    description: "Brand marketing, growth, and content strategy.",
    head: { name: "Chris Wang", initials: "CW" },
    recruiters: [],
    recruiterCount: 0,
    openPositions: 2,
    status: "Active",
  },
  {
    id: "6",
    name: "Sales",
    description: "Revenue generation, client partnerships, and business development.",
    head: { name: "Tom Brown", initials: "TB" },
    recruiters: [
      { name: "Rachel Green", initials: "RG" },
    ],
    recruiterCount: 1,
    openPositions: 4,
    status: "Active",
  },
  {
    id: "7",
    name: "Operations",
    description: "Business operations, HR, and administrative functions.",
    head: { name: "Nina Patel", initials: "NP" },
    recruiters: [],
    recruiterCount: 0,
    openPositions: 1,
    status: "Inactive",
  },
  {
    id: "8",
    name: "Finance",
    description: "Financial planning, accounting, and compliance.",
    head: { name: "Emily Chen", initials: "EC" },
    recruiters: [],
    recruiterCount: 0,
    openPositions: 0,
    status: "Inactive",
  },
];

const statusColors: Record<string, string> = {
  Active: "bg-success/10 text-success",
  Inactive: "bg-muted text-muted-foreground",
};

const statusOptions = ["Active", "Inactive"];
const PAGE_SIZE = 6;

export default function DepartmentsPage() {
  const [search, setSearch] = useState("");
  const [activeStatusFilters, setActiveStatusFilters] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  const [newDept, setNewDept] = useState({
    name: "",
    description: "",
    head: "",
    status: "Active" as "Active" | "Inactive",
  });

  const handleStatusToggle = (status: string) => {
    setActiveStatusFilters((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
    setPage(1);
  };

  const handleRemoveFilter = (value: string) => {
    setActiveStatusFilters((prev) => prev.filter((s) => s !== value));
    setPage(1);
  };

  const handleClearAll = () => {
    setActiveStatusFilters([]);
    setPage(1);
  };

  const filterBadges: FilterOption[] = activeStatusFilters.map((s) => ({
    label: s,
    value: s,
  }));

  const filteredDepartments = useMemo(() => {
    return departments.filter((dept) => {
      const matchesSearch =
        !search ||
        dept.name.toLowerCase().includes(search.toLowerCase()) ||
        dept.description.toLowerCase().includes(search.toLowerCase()) ||
        dept.head.name.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        activeStatusFilters.length === 0 ||
        activeStatusFilters.includes(dept.status);

      return matchesSearch && matchesStatus;
    });
  }, [search, activeStatusFilters]);

  const totalPages = Math.ceil(filteredDepartments.length / PAGE_SIZE);
  const paginatedDepartments = filteredDepartments.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const getActionItems = (dept: Department): ActionMenuItem[] => [
    {
      label: "Edit",
      icon: Edit,
      onClick: () => {
        setSelectedDepartment(dept);
        setNewDept({
          name: dept.name,
          description: dept.description,
          head: dept.head.name,
          status: dept.status,
        });
        setEditDialogOpen(true);
      },
    },
    {
      label: "Delete",
      icon: Trash2,
      onClick: () => {
        setSelectedDepartment(dept);
        setDeleteDialogOpen(true);
      },
      destructive: true,
    },
  ];

  const handleCreate = () => {
    setCreateDialogOpen(false);
    setNewDept({ name: "", description: "", head: "", status: "Active" });
  };

  const handleEdit = () => {
    setEditDialogOpen(false);
    setSelectedDepartment(null);
    setNewDept({ name: "", description: "", head: "", status: "Active" });
  };

  const handleDelete = () => {
    setDeleteDialogOpen(false);
    setSelectedDepartment(null);
  };

  return (
    <div className="min-w-0 space-y-4 sm:space-y-6">
      <PageHeader
        title="Departments"
        description="Manage your organization's departments and their teams."
        action={
          <Button
            className="hidden sm:inline-flex"
            onClick={() => setCreateDialogOpen(true)}
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Create Department
          </Button>
        }
      />

      <div className="space-y-3">
        <div className="flex gap-2">
          <SearchInput
            placeholder="Search departments..."
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            className="flex-1 sm:max-w-sm"
          />

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="h-11 w-11 shrink-0 sm:h-11 sm:w-auto sm:px-3 sm:gap-1.5"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span className="hidden sm:inline">Status</span>
                  <ChevronDown className="hidden h-3.5 w-3.5 sm:block" />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {statusOptions.map((status) => (
                <DropdownMenuItem
                  key={status}
                  onClick={() => handleStatusToggle(status)}
                >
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

        <Filters
          filters={filterBadges}
          onRemove={handleRemoveFilter}
          onClearAll={handleClearAll}
        />
      </div>

      {filteredDepartments.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No departments found"
          description={
            search || filterBadges.length > 0
              ? "Try adjusting your search or filter criteria."
              : "Get started by creating your first department."
          }
          action={
            search || filterBadges.length > 0 ? (
              <Button variant="outline" onClick={handleClearAll}>
                Clear filters
              </Button>
            ) : (
              <Button onClick={() => setCreateDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-1.5" />
                Create Department
              </Button>
            )
          }
        />
      ) : (
        <>
          {/* Mobile: Card layout */}
          <div className="space-y-3 md:hidden">
            {paginatedDepartments.map((dept) => (
              <div
                key={dept.id}
                className="relative rounded-lg border border-border bg-card p-3 pr-10"
              >
                <div className="absolute top-2 right-2">
                  <ActionMenu items={getActionItems(dept)} />
                </div>

                <div className="space-y-2.5">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {dept.name}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                      {dept.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <User className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Head:</span>
                    <div className="flex items-center gap-1.5">
                      <Avatar size="sm">
                        <AvatarFallback>{dept.head.initials}</AvatarFallback>
                      </Avatar>
                      <span className="text-xs font-medium text-foreground">
                        {dept.head.name}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Recruiters:
                    </span>
                    {dept.recruiters.length > 0 ? (
                      <AvatarGroup>
                        {dept.recruiters.slice(0, 3).map((r) => (
                          <Avatar key={r.initials} size="sm">
                            <AvatarFallback>{r.initials}</AvatarFallback>
                          </Avatar>
                        ))}
                        {dept.recruiters.length > 3 && (
                          <AvatarGroupCount>
                            +{dept.recruiters.length - 3}
                          </AvatarGroupCount>
                        )}
                      </AvatarGroup>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        None assigned
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
                          statusColors[dept.status]
                        )}
                      >
                        {dept.status}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {dept.openPositions} open
                      </span>
                    </div>
                    <span className="text-xs font-medium text-foreground">
                      {dept.recruiterCount} recruiters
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
                  <TableHead>Department</TableHead>
                  <TableHead className="hidden lg:table-cell">Head</TableHead>
                  <TableHead>Recruiters</TableHead>
                  <TableHead className="hidden xl:table-cell">
                    Open Positions
                  </TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedDepartments.map((dept) => (
                  <TableRow key={dept.id}>
                    <TableCell>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {dept.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate max-w-50 lg:max-w-none">
                          {dept.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <Avatar size="sm">
                          <AvatarFallback>
                            {dept.head.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-foreground">
                          {dept.head.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {dept.recruiters.length > 0 ? (
                        <div className="flex items-center gap-2">
                          <AvatarGroup>
                            {dept.recruiters.slice(0, 3).map((r) => (
                              <Avatar key={r.initials} size="sm">
                                <AvatarFallback>
                                  {r.initials}
                                </AvatarFallback>
                              </Avatar>
                            ))}
                            {dept.recruiters.length > 3 && (
                              <AvatarGroupCount>
                                +{dept.recruiters.length - 3}
                              </AvatarGroupCount>
                            )}
                          </AvatarGroup>
                          <span className="text-sm text-muted-foreground">
                            {dept.recruiterCount}
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          None
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                      <span className="text-sm font-medium text-foreground">
                        {dept.openPositions}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
                          statusColors[dept.status]
                        )}
                      >
                        {dept.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <ActionMenu items={getActionItems(dept)} />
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
                {Math.min(page * PAGE_SIZE, filteredDepartments.length)} of{" "}
                {filteredDepartments.length} departments
              </p>
              <p className="text-xs text-muted-foreground sm:hidden">
                {(page - 1) * PAGE_SIZE + 1}–
                {Math.min(page * PAGE_SIZE, filteredDepartments.length)} of{" "}
                {filteredDepartments.length}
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
                  {Array.from(
                    { length: Math.min(5, totalPages) },
                    (_, i) => {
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
                        <PaginationItem
                          key={pageNum}
                          className="hidden sm:list-item"
                        >
                          <PaginationLink
                            isActive={page === pageNum}
                            onClick={() => setPage(pageNum)}
                          >
                            {pageNum}
                          </PaginationLink>
                        </PaginationItem>
                      );
                    }
                  )}
                  <PaginationItem>
                    <PaginationNext
                      text="Next"
                      onClick={() =>
                        setPage((p) => Math.min(totalPages, p + 1))
                      }
                      aria-disabled={page === totalPages}
                      className={cn(
                        page === totalPages &&
                          "pointer-events-none opacity-50"
                      )}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </>
      )}

      {/* Create Department Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create Department</DialogTitle>
            <DialogDescription>
              Add a new department to your organization.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <label
                htmlFor="create-name"
                className="text-sm font-medium text-foreground"
              >
                Department Name
              </label>
              <Input
                id="create-name"
                placeholder="e.g. Engineering"
                value={newDept.name}
                onChange={(e) =>
                  setNewDept((prev) => ({ ...prev, name: e.target.value }))
                }
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="create-desc"
                className="text-sm font-medium text-foreground"
              >
                Description
              </label>
              <Input
                id="create-desc"
                placeholder="e.g. Software development and infrastructure"
                value={newDept.description}
                onChange={(e) =>
                  setNewDept((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="create-head"
                className="text-sm font-medium text-foreground"
              >
                Department Head
              </label>
              <Input
                id="create-head"
                placeholder="e.g. John Doe"
                value={newDept.head}
                onChange={(e) =>
                  setNewDept((prev) => ({ ...prev, head: e.target.value }))
                }
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Status
              </label>
              <div className="flex gap-2">
                {(["Active", "Inactive"] as const).map((status) => (
                  <Button
                    key={status}
                    variant={
                      newDept.status === status ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() =>
                      setNewDept((prev) => ({ ...prev, status }))
                    }
                    className="flex-1"
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCreateDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleCreate}>Create Department</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Department Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Department</DialogTitle>
            <DialogDescription>
              Update department details.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <label
                htmlFor="edit-name"
                className="text-sm font-medium text-foreground"
              >
                Department Name
              </label>
              <Input
                id="edit-name"
                placeholder="e.g. Engineering"
                value={newDept.name}
                onChange={(e) =>
                  setNewDept((prev) => ({ ...prev, name: e.target.value }))
                }
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="edit-desc"
                className="text-sm font-medium text-foreground"
              >
                Description
              </label>
              <Input
                id="edit-desc"
                placeholder="e.g. Software development and infrastructure"
                value={newDept.description}
                onChange={(e) =>
                  setNewDept((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="edit-head"
                className="text-sm font-medium text-foreground"
              >
                Department Head
              </label>
              <Input
                id="edit-head"
                placeholder="e.g. John Doe"
                value={newDept.head}
                onChange={(e) =>
                  setNewDept((prev) => ({ ...prev, head: e.target.value }))
                }
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Status
              </label>
              <div className="flex gap-2">
                {(["Active", "Inactive"] as const).map((status) => (
                  <Button
                    key={status}
                    variant={
                      newDept.status === status ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() =>
                      setNewDept((prev) => ({ ...prev, status }))
                    }
                    className="flex-1"
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setEditDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Department"
        description={`Are you sure you want to delete "${selectedDepartment?.name}"? This action cannot be undone and will remove all associated data.`}
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={handleDelete}
      />

      {/* Mobile FAB */}
      <button
        onClick={() => setCreateDialogOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 md:hidden"
        aria-label="Create Department"
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  );
}
