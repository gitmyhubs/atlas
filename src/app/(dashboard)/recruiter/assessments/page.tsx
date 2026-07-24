import type { Metadata } from "next";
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
import { Plus } from "lucide-react";

export const metadata: Metadata = {
  title: "Assessments",
  description: "Manage coding assessments.",
};

const assessments = [
  { id: "1", title: "Frontend Fundamentals", role: "Senior Frontend", candidates: 12, avgScore: 85, status: "Active", created: "1 week ago" },
  { id: "2", title: "React & TypeScript", role: "Full Stack Dev", candidates: 8, avgScore: 78, status: "Active", created: "2 weeks ago" },
  { id: "3", title: "System Design", role: "Backend Developer", candidates: 15, avgScore: 72, status: "Active", created: "3 weeks ago" },
  { id: "4", title: "Database Design", role: "DevOps Engineer", candidates: 5, avgScore: 80, status: "Draft", created: "1 month ago" },
  { id: "5", title: "API Design Patterns", role: "Backend Developer", candidates: 0, avgScore: 0, status: "Draft", created: "2 months ago" },
];

const statusColors: Record<string, string> = {
  Active: "bg-success/10 text-success",
  Draft: "bg-muted text-muted-foreground",
  Archived: "bg-warning/10 text-warning",
};

export default function RecruiterAssessmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Assessments"
        description="Create and manage coding assessments for candidates."
        action={
          <Button>
            <Plus className="h-4 w-4 mr-1.5" />
            Create Assessment
          </Button>
        }
      />

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Assessment</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Candidates</TableHead>
              <TableHead>Avg Score</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {assessments.map((assessment) => (
              <TableRow key={assessment.id}>
                <TableCell>
                  <p className="text-sm font-medium text-foreground">{assessment.title}</p>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{assessment.role}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{assessment.candidates}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm font-medium text-foreground">
                    {assessment.avgScore > 0 ? `${assessment.avgScore}%` : "—"}
                  </span>
                </TableCell>
                <TableCell>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[assessment.status]}`}>
                    {assessment.status}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-xs text-muted-foreground">{assessment.created}</span>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">Edit</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
