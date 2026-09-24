"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileText,
  Inbox,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Shield,
  Users,
  Terminal,
} from "lucide-react";
import { useState, useCallback } from "react";
import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import type { NavGroup, UserProfile } from "@/lib/types";

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  onClose?: () => void;
  groups: readonly NavGroup[];
  workspace?: { name: string; plan?: string };
  user?: UserProfile;
  isMobile?: boolean;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Overview: LayoutDashboard,
  Interviews: Calendar,
  Assessments: FileText,
  "Company Assessments": FileText,
  "Coding Practice": Terminal,
  Resume: FileText,
  Applications: Inbox,
  Pipeline: BarChart3,
  Candidates: Users,
  Feedback: MessageSquare,
  Team: Users,
  Jobs: Briefcase,
  Analytics: BarChart3,
  Billing: CreditCard,
  Users: Users,
  Companies: Building2,
  Subscriptions: CreditCard,
  System: Shield,
  Settings: Settings,
  Notifications: Inbox,
  "Company Profile": Building2,
  Recruiters: Users,
};

export function Sidebar({ open, onToggle, onClose, groups, workspace, user, isMobile }: SidebarProps) {
  const pathname = usePathname();
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());

  const toggleGroup = useCallback((title: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      return next;
    });
  }, []);

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-card transition-all duration-200",
        isMobile
          ? cn("w-70 max-w-[85vw]", !open && "-translate-x-full")
          : cn("w-65", !open && "w-0 overflow-hidden")
      )}
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Header: Logo + Workspace + Collapse */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
        {open && (
          <div className="flex items-center gap-2 overflow-hidden">
            <Logo />
          </div>
        )}
        {!isMobile && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="h-10 w-10 shrink-0"
            aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
          >
            {open ? (
              <ChevronLeft className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
        )}
        {isMobile && open && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-11 w-11 shrink-0"
            aria-label="Close sidebar"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Workspace Info */}
      {open && workspace && (
        <div className="border-b border-border px-4 py-3">
          <p className="truncate text-sm font-medium text-foreground">
            {workspace.name}
          </p>
          {workspace.plan && (
            <p className="text-xs text-muted-foreground">{workspace.plan} Plan</p>
          )}
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-2 sm:px-3 sm:py-3" aria-label="Dashboard navigation">
        {groups.map((group) => {
          const isGroupCollapsed = group.title
            ? collapsedGroups.has(group.title)
            : false;

          return (
            <div key={group.title || "default"} className="mb-3">
              {group.title && open && (
                  <button
                    onClick={() => toggleGroup(group.title!)}
                    className="mb-1 flex min-h-11 w-full items-center justify-between rounded-md px-2 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground active:bg-muted/50"
                    aria-expanded={!isGroupCollapsed}
                  >
                    <span className="font-mono text-[11px]">{group.title}</span>
                    <ChevronDown
                      className={cn(
                        "h-3 w-3 transition-transform",
                        isGroupCollapsed && "-rotate-90"
                      )}
                    />
                  </button>
              )}
              <ul
                className={cn(
                  "space-y-0.5",
                  isGroupCollapsed && "hidden"
                )}
                role="list"
              >
                {[...group.items].map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                  const Icon = iconMap[item.label] || LayoutDashboard;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={isMobile ? onClose : undefined}
                        className={cn(
                          "flex min-h-11 items-center gap-3 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-primary/5 text-foreground"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                        aria-current={isActive ? "page" : undefined}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        {open && <span className="truncate">{item.label}</span>}
                        {isActive && open && (
                          <div className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Footer: User Profile + Settings */}
      {open && (
        <div className="shrink-0 border-t border-border p-3">
          {user?.role === "candidate" && (
            <Link
              href={ROUTES.candidateSettings}
              onClick={isMobile ? onClose : undefined}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                pathname === ROUTES.candidateSettings ||
                  pathname.startsWith(`${ROUTES.candidateSettings}/`)
                  ? "bg-primary/5 text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              aria-current={
                pathname === ROUTES.candidateSettings ||
                pathname.startsWith(`${ROUTES.candidateSettings}/`)
                  ? "page"
                  : undefined
              }
            >
              <Settings className="h-4 w-4 shrink-0" />
              {open && <span>Settings</span>}
              {open &&
                (pathname === ROUTES.candidateSettings ||
                  pathname.startsWith(`${ROUTES.candidateSettings}/`)) && (
                  <div className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                )}
            </Link>
          )}
          {user && (
            <div className="mt-2 flex items-center gap-3 rounded-md px-2.5 py-2">
              <Avatar size="sm">
                <AvatarFallback>{user.initials}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {user.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
