"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthCardHeader } from "@/components/common/auth-card-header";
import { LoginForm } from "@/components/common/login-form";
import { RegisterForm } from "@/components/common/register-form";
import { Card, CardContent } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";
import { AUTH_ROLE_CONFIG, getAuthHref, type AuthRole } from "@/lib/auth-role";

interface AuthExperienceProps {
  mode: "login" | "register";
  initialRole: AuthRole;
}

export function AuthExperience({ mode, initialRole }: AuthExperienceProps) {
  const [role, setRole] = useState<AuthRole>(initialRole);

  function handleRoleChange(nextRole: AuthRole) {
    if (nextRole === role) {
      return;
    }

    setRole(nextRole);

    const url = new URL(window.location.href);
    url.searchParams.set("role", nextRole);
    window.history.replaceState(window.history.state, "", url);
  }

  const config = AUTH_ROLE_CONFIG[role];
  const content = mode === "login" ? config.login : config.register;
  const Icon = config.icon;

  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-sm ring-border">
      <AuthCardHeader role={role} onRoleChange={handleRoleChange} />

      <CardContent className="p-6 sm:p-8">
        <div
          key={role}
          className="animate-in fade-in-0 slide-in-from-bottom-1 duration-200 motion-reduce:animate-none"
        >
          <div className="mb-6 text-center" aria-live="polite">
            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl border border-border bg-muted/60 text-foreground shadow-sm">
              <Icon aria-hidden="true" className="size-5" />
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {config.audience}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
              {content.title}
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {content.description}
            </p>
          </div>

          {mode === "login" ? (
            <LoginForm role={role} />
          ) : (
            <RegisterForm role={role} />
          )}

          <div className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "login" ? (
              <>
                New to Atlas?{" "}
                <Link
                  href={getAuthHref(ROUTES.register, role)}
                  className="rounded-sm font-medium text-foreground underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  Create a {config.label.toLowerCase()} account
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link
                  href={getAuthHref(ROUTES.login, role)}
                  className="rounded-sm font-medium text-foreground underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  Log in as {config.label}
                </Link>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
