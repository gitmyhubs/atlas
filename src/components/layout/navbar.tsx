"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { NAV_ITEMS, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-hairline bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-350 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.marketing.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm font-medium text-body transition-colors hover:text-ink",
                  pathname === item.href && "text-ink"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Link
            href={ROUTES.login}
            className={buttonVariants({ variant: "ghost", size: "sm" }) + " rounded-sm text-sm"}
          >
            Log In
          </Link>
          <Link
            href={ROUTES.register}
            className={buttonVariants({ size: "sm" }) + " rounded-sm text-sm"}
          >
            Sign Up
          </Link>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-md md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-hairline bg-canvas md:hidden">
          <div className="flex flex-col gap-1 p-4">
            {NAV_ITEMS.marketing.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-canvas-soft hover:text-ink",
                  pathname === item.href && "bg-canvas-soft text-ink"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-hairline pt-2">
              <Link
                href={ROUTES.login}
                className={buttonVariants({ variant: "ghost", size: "sm" }) + " justify-start rounded-sm text-sm"}
              >
                Log In
              </Link>
              <Link
                href={ROUTES.register}
                className={buttonVariants({ size: "sm" }) + " rounded-sm text-sm"}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
