import { BarChart3 } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

interface AnalyticsEmptyProps {
  hasFilters: boolean;
  onClearFilters?: () => void;
}

export function AnalyticsEmpty({ hasFilters, onClearFilters }: AnalyticsEmptyProps) {
  return (
    <EmptyState
      icon={BarChart3}
      title={hasFilters ? "No data matches your filters" : "No analytics data yet"}
      description={
        hasFilters
          ? "Try adjusting your filters to see more results."
          : "Analytics will appear here once you start receiving applications."
      }
      action={
        hasFilters && onClearFilters ? (
          <button
            onClick={onClearFilters}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted sm:h-10 sm:text-sm"
          >
            Clear filters
          </button>
        ) : undefined
      }
    />
  );
}
