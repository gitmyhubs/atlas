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
import { Plus, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const candidates = [
  { id: "1", name: "Sarah Chen", email: "sarah@example.com", role: "Senior Frontend", score: 92, status: "Interview", initials: "SC" },
  { id: "2", name: "Marcus Johnson", email: "marcus@example.com", role: "Product Manager", score: 88, status: "Screening", initials: "MJ" },
  { id: "3", name: "Priya Patel", email: "priya@example.com", role: "DevOps Engineer", score: 85, status: "Interview", initials: "PP" },
  { id: "4", name: "Jordan Lee", email: "jordan@example.com", role: "Full Stack Dev", score: 82, status: "Applied", initials: "JL" },
  { id: "5", name: "Alex Kim", email: "alex@example.com", role: "Backend Developer", score: 78, status: "Assessment", initials: "AK" },
  { id: "6", name: "Emily Rodriguez", email: "emily@example.com", role: "UX Designer", score: 90, status: "Offer", initials: "ER" },
];

const statusColors: Record<string, string> = {
  Applied: "bg-muted text-muted-foreground",
  Screening: "bg-warning/10 text-warning",
  Assessment: "bg-muted text-muted-foreground",
  Interview: "bg-primary/10 text-primary",
  Offer: "bg-success/10 text-success",
};

export default function RecruiterCandidatesPage() {
  const [search, setSearch] = useState("");

  const filteredCandidates = useMemo(() => {
    if (!search) return candidates;
    const q = search.toLowerCase();
    return candidates.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="min-w-0 space-y-4 sm:space-y-6">
      <PageHeader
        title="Candidates"
        description="View and manage your candidate pool."
        action={
          <Button className="min-h-11 sm:min-h-0">
            <Plus className="h-4 w-4 mr-1.5" />
            Add Candidate
          </Button>
        }
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <SearchInput
          placeholder="Search candidates..."
          value={search}
          onChange={setSearch}
          className="w-full sm:max-w-sm"
        />
      </div>

      {/* Mobile: Card layout */}
      <div className="space-y-3 md:hidden">
        {filteredCandidates.length === 0 ? (
          <div className="flex h-24 items-center justify-center rounded-lg border border-border bg-card text-sm text-muted-foreground">
            No candidates found.
          </div>
        ) : (
          filteredCandidates.map((candidate) => (
            <div
              key={candidate.id}
              className="rounded-lg border border-border bg-card p-3 transition-colors hover:bg-muted/30"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Avatar size="sm">
                    <AvatarFallback>{candidate.initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{candidate.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{candidate.email}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-foreground shrink-0">{candidate.score}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{candidate.role}</span>
                  <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", statusColors[candidate.status])}>
                    {candidate.status}
                  </span>
                </div>
                <Button variant="ghost" size="sm" className="min-h-11 px-3 sm:min-h-0 gap-1">
                  View
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop: Table layout */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Candidate</TableHead>
              <TableHead className="hidden lg:table-cell">Role</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCandidates.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No candidates found.
                </TableCell>
              </TableRow>
            ) : (
              filteredCandidates.map((candidate) => (
                <TableRow key={candidate.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar size="sm">
                        <AvatarFallback>{candidate.initials}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground">{candidate.name}</p>
                        <p className="text-xs text-muted-foreground">{candidate.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span className="text-sm text-muted-foreground">{candidate.role}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-foreground">{candidate.score}%</span>
                  </TableCell>
                  <TableCell>
                    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", statusColors[candidate.status])}>
                      {candidate.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">View</Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
