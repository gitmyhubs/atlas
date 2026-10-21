"use client";

import { Menu } from "lucide-react";
import { Breadcrumb } from "@/components/dashboard/breadcrumb";
import { NotificationButton } from "@/components/dashboard/notification-button";
import { UserMenu } from "@/components/dashboard/user-menu";
import { Button } from "@/components/ui/button";
import type { UserProfile } from "@/lib/types";

interface HeaderProps {
  onMenuToggle: () => void;
  user?: UserProfile;
}

export function Header({ onMenuToggle, user }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-30 border-b border-border bg-card/80 px-3 backdrop-blur-md sm:px-4 md:px-6"
      role="banner"
    >
      <div className="mx-auto flex h-14 w-full max-w-350 items-center gap-1.5 sm:gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuToggle}
          className="h-11 w-11 shrink-0"
          aria-label="Toggle sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="min-w-0 flex-1 overflow-hidden">
          <Breadcrumb />
        </div>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <NotificationButton />
          <UserMenu user={user} />
        </div>
      </div>
    </header>
  );
}
