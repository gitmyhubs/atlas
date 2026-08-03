"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

export const dateRangeOptions = [
  { label: "All Time", value: "" },
  { label: "Last 7 Days", value: "7" },
  { label: "Last 14 Days", value: "14" },
  { label: "Last 30 Days", value: "30" },
  { label: "Last 60 Days", value: "60" },
  { label: "Last 90 Days", value: "90" },
];

const departmentOptions = [
  "Engineering",
  "Product",
  "Design",
  "Marketing",
  "Data",
  "Operations",
  "Sales",
  "Human Resources",
];

const jobPositionOptions = [
  "Senior Frontend Engineer",
  "Product Manager",
  "DevOps Engineer",
  "UX Designer",
  "Backend Developer",
  "Data Analyst",
  "Lead iOS Developer",
  "Marketing Manager",
  "Junior React Developer",
  "QA Engineer",
];

interface AnalyticsFiltersProps {
  dateRange: string;
  department: string;
  jobPosition: string;
  onDateRangeChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onJobPositionChange: (value: string) => void;
  onReset: () => void;
}

export function AnalyticsFilters({
  dateRange,
  department,
  jobPosition,
  onDateRangeChange,
  onDepartmentChange,
  onJobPositionChange,
  onReset,
}: AnalyticsFiltersProps) {
  const hasActiveFilters = dateRange || department || jobPosition;

  const selectedDateLabel = dateRange
    ? dateRangeOptions.find((o) => o.value === dateRange)?.label ?? dateRange
    : "";

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size={undefined}
              className="gap-1 h-8 px-2 text-xs sm:h-7 sm:px-2.5 sm:text-[0.8rem]"
            />
          }
        >
          <span className="truncate max-w-20 sm:max-w-none">
            Date Range{dateRange ? `: ${selectedDateLabel}` : ""}
          </span>
          <ChevronDown className="h-3 w-3 shrink-0" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuRadioGroup
            value={dateRange}
            onValueChange={onDateRangeChange}
          >
            {dateRangeOptions.map((option) => (
              <DropdownMenuRadioItem key={option.value} value={option.value}>
                {option.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size={undefined}
              className="gap-1 h-8 px-2 text-xs sm:h-7 sm:px-2.5 sm:text-[0.8rem]"
            />
          }
        >
          <span className="truncate max-w-20 sm:max-w-none">
            Department{department ? `: ${department}` : ""}
          </span>
          <ChevronDown className="h-3 w-3 shrink-0" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuRadioGroup
            value={department}
            onValueChange={onDepartmentChange}
          >
            <DropdownMenuRadioItem value="">
              All Departments
            </DropdownMenuRadioItem>
            {departmentOptions.map((option) => (
              <DropdownMenuRadioItem key={option} value={option}>
                {option}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size={undefined}
              className="gap-1 h-8 px-2 text-xs sm:h-7 sm:px-2.5 sm:text-[0.8rem]"
            />
          }
        >
          <span className="truncate max-w-20 sm:max-w-none">
            Job Position{jobPosition ? `: ${jobPosition}` : ""}
          </span>
          <ChevronDown className="h-3 w-3 shrink-0" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuRadioGroup
            value={jobPosition}
            onValueChange={onJobPositionChange}
          >
            <DropdownMenuRadioItem value="">
              All Positions
            </DropdownMenuRadioItem>
            {jobPositionOptions.map((option) => (
              <DropdownMenuRadioItem key={option} value={option}>
                {option}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size={undefined}
          className="h-8 px-2 text-xs sm:h-7 sm:text-[0.8rem]"
          onClick={onReset}
        >
          Reset
        </Button>
      )}
    </div>
  );
}
