"use client";

import { Menu, Search, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/dashboard/breadcrumb";
import { SearchInput } from "@/components/ui/search-input";
import { NotificationButton } from "@/components/dashboard/notification-button";
import { UserMenu } from "@/components/dashboard/user-menu";

interface HeaderProps {
  onMenuToggle: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-card/80 px-2 backdrop-blur-md sm:gap-4 sm:px-4 md:px-6"
      role="banner"
    >
      <button
        onClick={onMenuToggle}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md hover:bg-muted"
        aria-label="Toggle sidebar"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="min-w-0 flex-1 overflow-hidden">
        <Breadcrumb />
      </div>

      {/* Search Bar - desktop only */}
      <div className="hidden flex-1 md:block">
        <SearchInput placeholder="Search anything..." className="max-w-xs" />
      </div>

      <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
        {/* Mobile Search */}
        <Button
          variant="ghost"
          size="icon"
          className="h-11 w-11 md:hidden"
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </Button>

        {/* Quick Actions - hidden on xs */}
        <Button
          variant="ghost"
          size="icon"
          className="hidden h-11 w-11 sm:flex"
          aria-label="Quick actions"
        >
          <Zap className="h-5 w-5" />
        </Button>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications */}
        <NotificationButton />

        {/* User Menu */}
        <UserMenu />
      </div>
    </header>
  );
}
