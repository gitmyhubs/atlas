"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
          <h2 className="text-xl font-semibold">Something went wrong</h2>
          <p className="max-w-md text-sm text-gray-500">
            {error.message || "An unexpected error occurred."}
          </p>
          <Button onClick={reset} variant="secondary">
            Try again
          </Button>
        </div>
      </body>
    </html>
  );
}
