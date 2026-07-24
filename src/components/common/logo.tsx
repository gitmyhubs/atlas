import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900">
        <span className="text-sm font-bold text-white">A</span>
      </div>
      <span className="text-lg font-semibold tracking-tight">{APP_NAME}</span>
    </Link>
  );
}
