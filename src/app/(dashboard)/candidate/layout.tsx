import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { NAV_GROUPS } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    template: "%s | Candidate Dashboard",
    default: "Candidate Dashboard",
  },
  description: "Your candidate overview.",
};

export default function CandidateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      groups={NAV_GROUPS.candidate}
      workspace={{ name: "Atlas Workspace", plan: "Pro" }}
      user={{
        name: "Sarah Chen",
        email: "sarah.chen@email.com",
        initials: "SC",
        role: "candidate",
      }}
    >
      {children}
    </DashboardShell>
  );
}
