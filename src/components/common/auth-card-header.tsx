"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/common/logo";
import { AuthRoleTabs } from "@/components/common/auth-role-tabs";
import { ROUTES } from "@/lib/constants";
import type { AuthRole } from "@/lib/auth-role";

interface AuthCardHeaderProps {
  role: AuthRole;
  onRoleChange: (role: AuthRole) => void;
}

export function AuthCardHeader({ role, onRoleChange }: AuthCardHeaderProps) {
  return (
    <div className="space-y-4 border-b border-border px-6 py-5 sm:px-8">
      <div className="flex items-center justify-between gap-3">
        <div className="shrink-0">
          <Logo />
        </div>
        <Link
          href={ROUTES.home}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Back to Home
        </Link>
      </div>
      <AuthRoleTabs value={role} onValueChange={onRoleChange} />
    </div>
  );
}
