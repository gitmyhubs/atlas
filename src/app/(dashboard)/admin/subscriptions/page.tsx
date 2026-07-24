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
  title: "Subscriptions",
  description: "Manage platform subscriptions.",
};

const subscriptions = [
  { id: "1", company: "TechCorp Inc", plan: "Enterprise", price: "$499/mo", status: "Active", renewDate: "Jan 15, 2027" },
  { id: "2", company: "StartupXYZ", plan: "Pro", price: "$99/mo", status: "Active", renewDate: "Feb 20, 2027" },
  { id: "3", company: "CompanyInc", plan: "Free", price: "$0/mo", status: "Active", renewDate: "N/A" },
  { id: "4", company: "BigEnterprise", plan: "Enterprise", price: "$499/mo", status: "Active", renewDate: "Mar 10, 2027" },
  { id: "5", company: "SmallBiz Co", plan: "Pro", price: "$99/mo", status: "Canceled", renewDate: "Expired" },
];

const planColors: Record<string, string> = {
  Enterprise: "bg-primary/10 text-primary",
  Pro: "bg-success/10 text-success",
  Free: "bg-muted text-muted-foreground",
};

export default function AdminSubscriptionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriptions"
        description="Manage all platform subscriptions and billing."
        action={
          <Button>
            <Plus className="h-4 w-4 mr-1.5" />
            Add Subscription
          </Button>
        }
      />

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Renew Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subscriptions.map((sub) => (
              <TableRow key={sub.id}>
                <TableCell>
                  <p className="text-sm font-medium text-foreground">{sub.company}</p>
                </TableCell>
                <TableCell>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${planColors[sub.plan]}`}>
                    {sub.plan}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{sub.price}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{sub.renewDate}</span>
                </TableCell>
                <TableCell>
                  <Badge variant={sub.status === "Active" ? "default" : "destructive"}>
                    {sub.status}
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
