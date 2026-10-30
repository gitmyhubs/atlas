"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROUTES } from "@/lib/constants";
import { AUTH_ROLE_CONFIG, getAuthHref, type AuthRole } from "@/lib/auth-role";

interface LoginFormProps {
  role: AuthRole;
}

export function LoginForm({ role }: LoginFormProps) {
  const config = AUTH_ROLE_CONFIG[role];

  return (
    <form
      className="space-y-5"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="space-y-2">
        <Label htmlFor="email">{config.emailLabel}</Label>
        <Input
          id="email"
          type="email"
          placeholder={config.emailPlaceholder}
          autoComplete="email"
          className="h-10"
          required
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <Label htmlFor="password">Password</Label>
          <Link
            href={getAuthHref(ROUTES.forgotPassword, role)}
            className="rounded-sm text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            Forgot password?
          </Link>
        </div>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          className="h-10"
          required
        />
      </div>

      <Button type="submit" className="h-10 w-full">
        {config.login.cta}
      </Button>
    </form>
  );
}
