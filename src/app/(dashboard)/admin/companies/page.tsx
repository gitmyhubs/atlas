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
import { Plus } from "lucide-react";

export const metadata: Metadata = {
  title: "Companies",
  description: "Manage platform companies.",
};

const companies = [
  { id: "1", name: "TechCorp Inc", plan: "Enterprise", users: 24, status: "Active", industry: "Technology" },
  { id: "2", name: "StartupXYZ", plan: "Pro", users: 8, status: "Active", industry: "SaaS" },
  { id: "3", name: "CompanyInc", plan: "Free", users: 3, status: "Active", industry: "Finance" },
  { id: "4", name: "BigEnterprise", plan: "Enterprise", users: 156, status: "Active", industry: "Healthcare" },
  { id: "5", name: "SmallBiz Co", plan: "Pro", users: 5, status: "Inactive", industry: "Retail" },
];

const planColors: Record<string, string> = {
  Enterprise: "bg-primary/10 text-primary",
  Pro: "bg-success/10 text-success",
  Free: "bg-muted text-muted-foreground",
};

export default function AdminCompaniesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Companies"
        description="Manage all platform companies and their subscriptions."
        action={
          <Button>
            <Plus className="h-4 w-4 mr-1.5" />
            Add Company
          </Button>
        }
      />

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Users</TableHead>
              <TableHead>Industry</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {companies.map((company) => (
              <TableRow key={company.id}>
                <TableCell>
                  <p className="text-sm font-medium text-foreground">{company.name}</p>
                </TableCell>
                <TableCell>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${planColors[company.plan]}`}>
                    {company.plan}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{company.users}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{company.industry}</span>
                </TableCell>
                <TableCell>
                  <Badge variant={company.status === "Active" ? "default" : "secondary"}>
                    {company.status}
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
