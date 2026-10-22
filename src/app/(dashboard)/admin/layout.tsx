import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { NAV_GROUPS } from "@/lib/constants";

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
      user={{
        name: "Admin User",
        email: "admin@atlas.dev",
        initials: "AU",
        role: "admin",
      }}
    >
      {children}
    </DashboardShell>
  );
}
