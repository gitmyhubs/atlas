"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Settings, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROLE_ROUTES, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { UserProfile, UserRole } from "@/lib/types";

interface UserMenuProps {
  user?: UserProfile;
}

const ROLE_LABELS: Record<UserRole, string> = {
  candidate: "Candidate",
  company: "Company",
  recruiter: "Recruiter",
  admin: "Platform Admin",
};

const ACCOUNT_LABELS: Record<UserRole, string> = {
  candidate: "Candidate account",
  company: "Company account",
  recruiter: "Recruiter account",
  admin: "Admin account",
};

function getInitials(name?: string) {
  if (!name) return "";

  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getRoleFromPath(pathname: string): UserRole | undefined {
  const [segment] = pathname.split("/").filter(Boolean);

  if (
    segment === "candidate" ||
    segment === "company" ||
    segment === "recruiter" ||
    segment === "admin"
  ) {
    return segment;
  }

  return undefined;
}

export function UserMenu({ user }: UserMenuProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const role = user?.role ?? getRoleFromPath(pathname);
  const routes = role ? ROLE_ROUTES[role] : ROLE_ROUTES.candidate;
  const name = user?.name?.trim();
  const email = user?.email?.trim();
  const displayName = name || (role ? ACCOUNT_LABELS[role] : "Account");
  const initials = user?.initials?.trim() || getInitials(name);
  const avatarSrc = user?.avatar?.trim() || undefined;
  const displayEmail = email || "No email added";

  const handleSignOut = () => {
    setOpen(false);
    router.push(role === "admin" ? ROUTES.adminLogin : ROUTES.login);
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        className="flex min-h-11 min-w-11 cursor-pointer items-center gap-2 rounded-lg px-1.5 py-1 text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-muted sm:px-2"
        aria-label={`Account menu for ${displayName}`}
      >
        <Avatar size="sm">
          {avatarSrc ? (
            <AvatarImage src={avatarSrc} alt="" />
          ) : null}
          <AvatarFallback>
            {initials || <UserRound aria-hidden="true" className="size-3.5" />}
          </AvatarFallback>
        </Avatar>
        <span className="hidden max-w-40 truncate font-medium text-foreground sm:inline-block">
          {displayName}
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-72 max-w-[calc(100vw-1rem)] p-1.5"
      >
        <div className="flex items-start gap-3 px-2 py-2">
          <Avatar size="lg">
            {avatarSrc ? (
              <AvatarImage src={avatarSrc} alt="" />
            ) : null}
            <AvatarFallback>
              {initials || <UserRound aria-hidden="true" className="size-4" />}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground"
                title={displayName}
              >
                {displayName}
              </span>
              {role ? (
                <Badge
                  variant="secondary"
                  className="h-5 shrink-0 px-1.5 text-[10px]"
                >
                  {ROLE_LABELS[role]}
                </Badge>
              ) : null}
            </div>
            <span
              className={cn(
                "mt-0.5 block truncate text-xs text-muted-foreground",
                !email && "italic"
              )}
              title={displayEmail}
            >
              {displayEmail}
            </span>
          </div>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuLinkItem
            render={<Link href={routes.profile} />}
            closeOnClick
            onClick={() => setOpen(false)}
            className="min-h-11 cursor-pointer gap-2 px-2"
          >
            <UserRound aria-hidden="true" className="size-4" />
            My Profile
          </DropdownMenuLinkItem>
          <DropdownMenuLinkItem
            render={<Link href={routes.settings} />}
            closeOnClick
            onClick={() => setOpen(false)}
            className="min-h-11 cursor-pointer gap-2 px-2"
          >
            <Settings aria-hidden="true" className="size-4" />
            Settings
          </DropdownMenuLinkItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          variant="destructive"
          onClick={handleSignOut}
          className="min-h-11 cursor-pointer gap-2 px-2"
        >
          <LogOut aria-hidden="true" className="size-4" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
