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
  title: "Users",
  description: "Manage platform users.",
};

const users = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "Recruiter",
    status: "Active",
    initials: "JD",
  },
  {
    id: "2",
    name: "Sarah Chen",
    email: "sarah@techcorp.com",
    role: "Candidate",
    status: "Active",
    initials: "SC",
  },
  {
    id: "3",
    name: "Marcus Johnson",
    email: "marcus@startup.com",
    role: "Interviewer",
    status: "Active",
    initials: "MJ",
  },
  {
    id: "4",
    name: "Emily Rodriguez",
    email: "emily@company.com",
    role: "Company Admin",
    status: "Active",
    initials: "ER",
  },
  {
    id: "5",
    name: "Alex Kim",
    email: "alex@dev.com",
    role: "Candidate",
    status: "Inactive",
    initials: "AK",
  },
  {
    id: "6",
    name: "Priya Patel",
    email: "priya@recruiter.com",
    role: "Recruiter",
    status: "Active",
    initials: "PP",
  },
];

const roleColors: Record<string, string> = {
  Recruiter: "bg-primary/10 text-primary",
  Candidate: "bg-success/10 text-success",
  Interviewer: "bg-violet-soft text-violet-deep",
  "Company Admin": "bg-warning/10 text-warning",
};

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage all platform users and their roles."
        action={
          <Button>
            <Plus className="h-4 w-4 mr-1.5" />
            Add User
          </Button>
        }
      />

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar size="sm">
                      <AvatarFallback>{user.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${roleColors[user.role] || "bg-muted text-muted-foreground"}`}>
                    {user.role}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge variant={user.status === "Active" ? "default" : "secondary"}>
                    {user.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
