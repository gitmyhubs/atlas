import { BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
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
          <Button variant="outline" size="sm" onClick={onClearFilters}>
            Clear filters
          </Button>
        ) : undefined
      }
    />
  );
}
