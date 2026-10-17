"use client";

import { Menu } from "lucide-react";
import { Breadcrumb } from "@/components/dashboard/breadcrumb";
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

      <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
        {/* Notifications */}
        <NotificationButton />

        {/* User Menu */}
        <UserMenu />
      </div>
    </header>
  );
}
