import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { NAV_GROUPS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Company Dashboard",
  description: "Your company overview.",
};

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      groups={NAV_GROUPS.company}
      workspace={{ name: "Atlas Workspace", plan: "Pro" }}
      user={{
        name: "Jane Smith",
        email: "jane@example.com",
        initials: "JS",
        role: "company",
      }}
    >
      {children}
    </DashboardShell>
  );
}
