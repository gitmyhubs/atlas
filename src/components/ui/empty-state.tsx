import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 px-4 py-8 text-center sm:px-6 sm:py-10 lg:py-12",
        className
      )}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted sm:h-12 sm:w-12">
        <Icon className="h-5 w-5 text-muted-foreground sm:h-6 sm:w-6" />
      </div>
      <h3 className="mt-3 text-sm font-medium text-foreground sm:mt-4">{title}</h3>
      <p className="mt-1 max-w-sm text-xs text-muted-foreground sm:text-sm">
        {description}
      </p>
      {action && <div className="mt-3 sm:mt-4">{action}</div>}
    </div>
  );
}
