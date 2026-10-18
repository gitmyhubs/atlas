"use client";

import { Menu } from "lucide-react";
import { Breadcrumb } from "@/components/dashboard/breadcrumb";
import { NotificationButton } from "@/components/dashboard/notification-button";
import { UserMenu } from "@/components/dashboard/user-menu";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onMenuToggle: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-card/80 px-2 backdrop-blur-md sm:gap-3 sm:px-4 md:px-6"
      role="banner"
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={onMenuToggle}
        className="h-11 w-11 shrink-0"
        aria-label="Toggle sidebar"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="min-w-0 flex-1">
        <Breadcrumb />
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <NotificationButton />
        <UserMenu />
      </div>
    </header>
  );
}
