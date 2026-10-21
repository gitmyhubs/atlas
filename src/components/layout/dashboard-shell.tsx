"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/dashboard-footer";
import { useSidebar } from "@/hooks/use-sidebar";
import { cn } from "@/lib/utils";
import type { NavGroup, UserProfile } from "@/lib/types";

interface DashboardShellProps {
  children: React.ReactNode;
  groups: readonly NavGroup[];
  workspace?: { name: string; plan?: string };
  user?: UserProfile;
  showFooter?: boolean;
}

export function DashboardShell({
  children,
  groups,
  workspace,
  user,
  showFooter = true,
}: DashboardShellProps) {
  const { open, isMobile, mounted, toggle, setSidebarOpen } = useSidebar();

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-background">
      {/* Mobile Backdrop */}
      {mounted && isMobile && (
        <div
          className={cn(
            "fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm transition-all duration-300 ease-in-out",
            open
              ? "opacity-100"
              : "opacity-0 pointer-events-none"
          )}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <Sidebar
        open={open}
        onToggle={toggle}
        onClose={() => setSidebarOpen(false)}
        groups={[...groups]}
        workspace={workspace}
        user={user}
        isMobile={isMobile}
      />

      {/* Main Content Area */}
      <div
        className={cn(
          "flex min-h-screen flex-1 flex-col overflow-x-hidden transition-all duration-200",
          !isMobile && open && "ml-65"
        )}
      >
        <Header onMenuToggle={toggle} user={user} />

        <main
          className="flex-1 overflow-x-hidden p-3 sm:p-4 md:p-6"
          role="main"
          aria-label="Main content"
        >
          <div className="mx-auto w-full max-w-350">{children}</div>
        </main>

        {showFooter && <Footer />}
      </div>
    </div>
  );
}
