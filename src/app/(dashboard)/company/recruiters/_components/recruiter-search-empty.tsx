import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

interface RecruiterSearchEmptyProps {
  onClearFilters?: () => void;
}

export function RecruiterSearchEmpty({ onClearFilters }: RecruiterSearchEmptyProps) {
  return (
    <EmptyState
      icon={Search}
      title="No recruiters found"
      description="No recruiters match your current search or filter criteria. Try adjusting your filters or clearing them to see all recruiters."
      action={
        onClearFilters ? (
          <Button variant="outline" size="sm" onClick={onClearFilters}>
            Clear filters
          </Button>
        ) : undefined
      }
    />
  );
}
