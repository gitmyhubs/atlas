import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { NAV_GROUPS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Recruiter Dashboard",
  description: "Your recruiter overview.",
};

export default function RecruiterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      groups={NAV_GROUPS.recruiter}
      workspace={{ name: "Atlas Workspace", plan: "Pro" }}
      user={{ name: "John Doe", email: "john@example.com", initials: "JD", role: "recruiter" }}
    >
      {children}
    </DashboardShell>
  );
}
