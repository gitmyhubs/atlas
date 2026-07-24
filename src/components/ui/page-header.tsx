import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  breadcrumb?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  action,
  breadcrumb,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("space-y-1", className)}>
      {breadcrumb}
      <div className="flex flex-row items-start justify-between gap-2 sm:items-center sm:gap-4">
        <div className="min-w-0 space-y-1">
          <h1 className="text-base font-semibold tracking-tight text-foreground sm:text-xl lg:text-2xl">
            {title}
          </h1>
          {description && (
            <p className="text-xs text-muted-foreground sm:text-sm">{description}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
