import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="mb-2 font-mono text-6xl font-bold text-hairline-strong">
        404
      </div>
      <h2 className="text-xl font-semibold text-ink">Page not found</h2>
      <p className="max-w-md text-sm text-body">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className={buttonVariants({ variant: "secondary" }) + " rounded-full"}
      >
        Go back home
      </Link>
    </div>
  );
}
