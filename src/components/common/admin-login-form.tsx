"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROUTES } from "@/lib/constants";

const DEMO_ADMIN_EMAIL = "admin@atlas.com";
const DEMO_ADMIN_PASSWORD = "Admin@123";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState(DEMO_ADMIN_EMAIL);
  const [password, setPassword] = useState(DEMO_ADMIN_PASSWORD);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (
      normalizedEmail !== DEMO_ADMIN_EMAIL ||
      password !== DEMO_ADMIN_PASSWORD
    ) {
      setError(
        "Incorrect email or password. Please use the Platform Admin demo credentials and try again.",
      );
      return;
    }

    setError(null);
    router.push(ROUTES.admin);
  }

  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-sm ring-border">
      <div className="border-b border-border px-6 py-5 sm:px-8">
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
      </div>

      <CardContent className="p-6 sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl border border-border bg-muted/60 text-foreground shadow-sm">
            <ShieldCheck aria-hidden="true" className="size-5" />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Administration
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
            Platform Admin Login
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Sign in to manage users, companies, subscriptions, and platform
            settings.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="admin-email">Email address</Label>
            <Input
              id="admin-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              className="h-10"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError(null);
              }}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "admin-login-error" : undefined}
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="admin-password">Password</Label>
              <Link
                href={ROUTES.forgotPassword}
                className="rounded-sm text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="h-10 pr-11"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError(null);
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "admin-login-error" : undefined}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                {showPassword ? (
                  <EyeOff aria-hidden="true" className="size-4" />
                ) : (
                  <Eye aria-hidden="true" className="size-4" />
                )}
              </button>
            </div>
          </div>

          {error ? (
            <p
              id="admin-login-error"
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </p>
          ) : null}

          <div className="flex items-center gap-2">
            <Checkbox
              id="admin-remember"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <Label
              htmlFor="admin-remember"
              className="cursor-pointer text-sm font-normal text-muted-foreground"
            >
              Remember me
            </Label>
          </div>

          <Button type="submit" className="h-10 w-full">
            Sign In
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Frontend preview only. Admin credentials are verified locally and are
          not used elsewhere on the platform.
        </p>
      </CardContent>
    </Card>
  );
}
