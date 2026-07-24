"use client";

import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface FilterOption {
  label: string;
  value: string;
}

interface FiltersProps {
  filters: FilterOption[];
  onRemove: (value: string) => void;
  onClearAll?: () => void;
  className?: string;
}

export function Filters({ filters, onRemove, onClearAll, className }: FiltersProps) {
  if (filters.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="text-xs font-medium text-muted-foreground">Filters:</span>
      {filters.map((filter) => (
        <Badge
          key={filter.value}
          variant="secondary"
          className="gap-1 py-0.5 pr-1 pl-2 text-xs"
        >
          <span className="max-w-30 truncate sm:max-w-none">
            {filter.label}
          </span>
          <button
            onClick={() => onRemove(filter.value)}
            className="ml-0.5 flex h-6 w-6 items-center justify-center rounded-full transition-colors hover:bg-muted sm:h-5 sm:w-5"
            aria-label={`Remove filter: ${filter.label}`}
          >
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}
      {filters.length > 1 && onClearAll && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="h-7 px-2 text-xs sm:h-6"
        >
          Clear all
        </Button>
      )}
    </div>
  );
}
