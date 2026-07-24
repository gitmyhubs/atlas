import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus } from "lucide-react";

export const metadata: Metadata = {
  title: "Team",
  description: "Manage your team members.",
};

const teamMembers = [
  { id: "1", name: "John Doe", email: "john@example.com", role: "Admin", status: "Active", initials: "JD", joined: "Jan 2024" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", role: "Recruiter", status: "Active", initials: "JS", joined: "Mar 2024" },
  { id: "3", name: "Mike Wilson", email: "mike@example.com", role: "Interviewer", status: "Active", initials: "MW", joined: "Jun 2024" },
  { id: "4", name: "Sarah Lee", email: "sarah@example.com", role: "Recruiter", status: "Active", initials: "SL", joined: "Aug 2024" },
  { id: "5", name: "Tom Brown", email: "tom@example.com", role: "Interviewer", status: "Inactive", initials: "TB", joined: "Oct 2024" },
];

const roleColors: Record<string, string> = {
  Admin: "bg-primary/10 text-primary",
  Recruiter: "bg-success/10 text-success",
  Interviewer: "bg-violet-soft text-violet-deep",
};

export default function CompanyTeamPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Team"
        description="Manage your team members and their roles."
        action={
          <Button>
            <Plus className="h-4 w-4 mr-1.5" />
            Invite Member
          </Button>
        }
      />

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teamMembers.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar size="sm">
                      <AvatarFallback>{member.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${roleColors[member.role]}`}>
                    {member.role}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-xs text-muted-foreground">{member.joined}</span>
                </TableCell>
                <TableCell>
                  <Badge variant={member.status === "Active" ? "default" : "secondary"}>
                    {member.status}
                  </Badge>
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
