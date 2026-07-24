import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  title,
  description,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex items-start justify-between gap-2 sm:gap-3 md:gap-4", className)}>
      <div className="min-w-0 space-y-0.5">
        <h2 className="text-xs font-semibold tracking-tight text-foreground sm:text-sm md:text-base">
          {title}
        </h2>
        {description && (
          <p className="text-[11px] text-muted-foreground sm:text-xs md:text-sm">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
