import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ADMIN_USER_PROFILE, NAV_GROUPS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Platform administration and management.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      groups={NAV_GROUPS.admin}
      workspace={{ name: "Atlas Admin", plan: "Enterprise" }}
      user={ADMIN_USER_PROFILE}
    >
      {children}
    </DashboardShell>
  );
}
