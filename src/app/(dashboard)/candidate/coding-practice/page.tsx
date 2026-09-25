"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Play,
  Clock,
  CheckCircle,
  Code,
  FileCode,
  ChevronRight,
  Trophy,
  Terminal,
  X,
  Filter,
  ChevronDown,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";

type ChallengeStatus = "active" | "completed";
type Difficulty = "Easy" | "Medium" | "Hard";

interface CodingChallenge {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  language: string;
  timeLimit: number;
  score: number | null;
  status: ChallengeStatus;
  completedAt: string | null;
  topics: string[];
}

const challenges: CodingChallenge[] = [
  {
    id: "1",
    title: "Two Sum",
    description:
      "Given an array of integers and a target, return indices of two numbers that add up to the target.",
    difficulty: "Easy",
    language: "JavaScript",
    timeLimit: 30,
    score: null,
    status: "active",
    completedAt: null,
    topics: ["Arrays", "Hash Map"],
  },
  {
    id: "2",
    title: "LRU Cache",
    description:
      "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.",
    difficulty: "Hard",
    language: "Python",
    timeLimit: 60,
    score: null,
    status: "active",
    completedAt: null,
    topics: ["Design", "Hash Map", "Linked List"],
  },
  {
    id: "3",
    title: "Binary Tree Level Order",
    description:
      "Given a binary tree, return the level order traversal of its nodes' values as a 2D array.",
    difficulty: "Medium",
    language: "Java",
    timeLimit: 45,
    score: null,
    status: "active",
    completedAt: null,
    topics: ["Trees", "BFS"],
  },
  {
    id: "4",
    title: "Valid Parentheses",
    description:
      "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    difficulty: "Easy",
    language: "TypeScript",
    timeLimit: 20,
    score: 95,
    status: "completed",
    completedAt: "2026-07-08T14:30:00",
    topics: ["Stack", "Strings"],
  },
  {
    id: "5",
    title: "Merge Intervals",
    description:
      "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals.",
    difficulty: "Medium",
    language: "JavaScript",
    timeLimit: 45,
    score: 82,
    status: "completed",
    completedAt: "2026-07-06T10:15:00",
    topics: ["Arrays", "Sorting"],
  },
  {
    id: "6",
    title: "Word Search II",
    description:
      "Given an m x n board of characters and a list of strings, return all words present on the board.",
    difficulty: "Hard",
    language: "Python",
    timeLimit: 60,
    score: 71,
    status: "completed",
    completedAt: "2026-07-03T09:00:00",
    topics: ["Trie", "DFS", "Backtracking"],
  },
  {
    id: "7",
    title: "Climbing Stairs",
    description:
      "You are climbing a staircase with n steps. Each time you can climb 1 or 2 steps. Find how many distinct ways to reach the top.",
    difficulty: "Easy",
    language: "C++",
    timeLimit: 20,
    score: 100,
    status: "completed",
    completedAt: "2026-07-01T16:45:00",
    topics: ["Dynamic Programming", "Math"],
  },
];

const difficultyConfig: Record<
  Difficulty,
  { variant: "default" | "secondary" | "destructive" | "outline"; className: string }
> = {
  Easy: {
    variant: "default",
    className: "bg-success/10 text-success",
  },
  Medium: {
    variant: "default",
    className: "bg-warning/10 text-warning",
  },
  Hard: {
    variant: "destructive",
    className: "",
  },
};

const languageColors: Record<string, string> = {
  JavaScript: "bg-warning/10 text-warning",
  TypeScript: "bg-primary/10 text-primary",
  Python: "bg-success/10 text-success",
  Java: "bg-error/10 text-error",
  "C++": "bg-cyan-brand/10 text-cyan-brand",
};

const allLanguages = [...new Set(challenges.map((c) => c.language))].sort();
const allDifficulties: Difficulty[] = ["Easy", "Medium", "Hard"];

function getScoreColor(score: number): string {
  if (score >= 90) return "text-success";
  if (score >= 75) return "text-foreground";
  if (score >= 60) return "text-warning";
  return "text-error";
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function FormattedDate({ dateStr }: { dateStr: string }) {
  const [formatted, setFormatted] = useState<string>(dateStr);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setFormatted(formatDate(dateStr));
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [dateStr]);

  return <>{formatted}</>;
}

export default function CandidateCodingPracticePage() {
  const [activeTab, setActiveTab] = useState<"active" | "completed">("active");
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const activeChallenges = useMemo(() => {
    return challenges.filter((c) => {
      if (c.status !== "active") return false;
      if (selectedDifficulty && c.difficulty !== selectedDifficulty) return false;
      if (selectedLanguage && c.language !== selectedLanguage) return false;
      return true;
    });
  }, [selectedDifficulty, selectedLanguage]);

  const completedChallenges = useMemo(() => {
    return challenges.filter((c) => {
      if (c.status !== "completed") return false;
      if (selectedDifficulty && c.difficulty !== selectedDifficulty) return false;
      if (selectedLanguage && c.language !== selectedLanguage) return false;
      return true;
    });
  }, [selectedDifficulty, selectedLanguage]);

  const totalCompleted = challenges.filter((c) => c.status === "completed").length;
  const averageScore =
    totalCompleted > 0
      ? Math.round(
          challenges
            .filter((c) => c.status === "completed")
            .reduce((sum, c) => sum + (c.score ?? 0), 0) / totalCompleted
        )
      : 0;

  const hasActiveFilters = selectedDifficulty !== null || selectedLanguage !== null;

  function clearFilters() {
    setSelectedDifficulty(null);
    setSelectedLanguage(null);
  }

  function removeFilter(type: "difficulty" | "language") {
    if (type === "difficulty") setSelectedDifficulty(null);
    if (type === "language") setSelectedLanguage(null);
  }

  const activeFilterCount = (selectedDifficulty ? 1 : 0) + (selectedLanguage ? 1 : 0);

  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHeader
        title="Coding Practice"
        description="Practice and test your programming skills with coding challenges."
        action={
          <Button size="sm" className="gap-1.5">
            <Terminal className="h-3.5 w-3.5" />
            Browse Challenges
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard
          title="Total Challenges"
          value={challenges.length}
          icon={Code}
          change={15}
          changeLabel="vs last month"
        />
        <StatCard
          title="Completed"
          value={totalCompleted}
          icon={CheckCircle}
          change={8}
          changeLabel="vs last month"
        />
        <StatCard
          title="Average Score"
          value={`${averageScore}%`}
          icon={Trophy}
          change={5}
          changeLabel="vs last month"
        />
        <StatCard
          title="Active"
          value={challenges.filter((c) => c.status === "active").length}
          icon={Play}
          description="Ready to start"
        />
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 rounded-lg bg-muted p-1">
        <button
          onClick={() => setActiveTab("active")}
          className={cn(
            "flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors sm:px-4",
            activeTab === "active"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Active Challenges
          {activeChallenges.length > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/10 px-1.5 text-xs text-primary">
              {activeChallenges.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab("completed")}
          className={cn(
            "flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors sm:px-4",
            activeTab === "completed"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Completed Challenges
        </button>
      </div>

      {/* Filter Bar */}
      <div className="space-y-2.5 sm:space-y-3">
        {/* Filter Toggle + Language Selector Row */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={showFilters ? "default" : "outline"}
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="min-h-11 gap-1.5 px-3"
          >
            <Filter className="h-3.5 w-3.5" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/10 px-1.5 text-xs text-primary">
                {activeFilterCount}
              </span>
            )}
          </Button>

          {/* Inline Language Selector */}
          <div className="relative">
            <select
              value={selectedLanguage ?? ""}
              onChange={(e) => setSelectedLanguage(e.target.value || null)}
              className="min-h-11 appearance-none rounded-lg border border-border bg-background px-3 pr-8 text-sm text-foreground transition-colors hover:bg-muted focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
            >
              <option value="">All Languages</option>
              {allLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="min-h-11 gap-1 px-2 text-xs"
            >
              <X className="h-3.5 w-3.5" />
              Clear all
            </Button>
          )}
        </div>

        {/* Expandable Difficulty Filters */}
        {showFilters && (
          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-muted/50 p-2.5 sm:p-3">
            <span className="text-xs font-medium text-muted-foreground">Difficulty:</span>
            {allDifficulties.map((diff) => {
              const isSelected = selectedDifficulty === diff;
              return (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(isSelected ? null : diff)}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                    isSelected
                      ? "border-foreground/20 bg-foreground/10 text-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                  )}
                >
                  {diff}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Filter Chips */}
        {hasActiveFilters && !showFilters && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted-foreground">Active:</span>
            {selectedDifficulty && (
              <Badge variant="secondary" className="gap-1 pr-1">
                {selectedDifficulty}
                <button
                  onClick={() => removeFilter("difficulty")}
                  className="ml-0.5 rounded-full p-0.5 hover:bg-muted"
                  aria-label={`Remove ${selectedDifficulty} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {selectedLanguage && (
              <Badge variant="secondary" className="gap-1 pr-1">
                {selectedLanguage}
                <button
                  onClick={() => removeFilter("language")}
                  className="ml-0.5 rounded-full p-0.5 hover:bg-muted"
                  aria-label={`Remove ${selectedLanguage} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Active Challenges */}
      {activeTab === "active" && (
        <div className="space-y-3 sm:space-y-4">
          {activeChallenges.length === 0 ? (
            <EmptyState
              icon={Code}
              title="No active challenges"
              description={
                hasActiveFilters
                  ? "No active challenges match your filters. Try adjusting your filters."
                  : "You don't have any active coding challenges. Browse available challenges to get started."
              }
              action={
                hasActiveFilters ? (
                  <Button size="sm" onClick={clearFilters}>
                    <X className="mr-1.5 h-3.5 w-3.5" />
                    Clear Filters
                  </Button>
                ) : (
                  <Button size="sm">
                    <Terminal className="mr-1.5 h-3.5 w-3.5" />
                    Browse Challenges
                  </Button>
                )
              }
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {activeChallenges.map((challenge) => {
                const diff = difficultyConfig[challenge.difficulty];
                return (
                  <Card key={challenge.id} className="group relative overflow-hidden">
                    <CardHeader className="pb-2 sm:pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 space-y-1">
                          <CardTitle className="text-sm sm:text-base">
                            {challenge.title}
                          </CardTitle>
                          <CardDescription className="text-xs">
                            {challenge.language}
                          </CardDescription>
                        </div>
                        <Badge
                          variant={diff.variant}
                          className={`shrink-0 ${diff.className}`}
                        >
                          {challenge.difficulty}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 px-3 sm:space-y-4 sm:px-4">
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {challenge.description}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {challenge.topics.map((topic) => (
                          <Badge key={topic} variant="outline" className="text-[10px]">
                            {topic}
                          </Badge>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs sm:gap-3">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <FileCode className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{challenge.language}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          <span>{challenge.timeLimit} min</span>
                        </div>
                      </div>

                      <Button className="w-full min-h-11 gap-1.5" size="sm">
                        <Play className="h-3.5 w-3.5" />
                        Start Coding Test
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Completed Challenges */}
      {activeTab === "completed" && (
        <div className="space-y-3 sm:space-y-4">
          <SectionHeader
            title="Completed Challenges"
            description={`${completedChallenges.length} challenge${completedChallenges.length !== 1 ? "s" : ""} completed`}
          />

          {/* Mobile/Tablet: Card View (visible below lg) */}
          <div className="space-y-2.5 lg:hidden sm:space-y-3">
            {completedChallenges.length === 0 ? (
              <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 text-center text-sm text-muted-foreground">
                {hasActiveFilters
                  ? "No completed challenges match your filters."
                  : "No completed challenges yet."}
              </div>
            ) : (
              completedChallenges.map((challenge) => {
                const diff = difficultyConfig[challenge.difficulty];
                return (
                  <Card key={challenge.id} className="overflow-hidden">
                    <CardContent className="space-y-2.5 p-3 sm:p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-foreground">
                            {challenge.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {challenge.language}
                          </p>
                        </div>
                        <Badge
                          variant={diff.variant}
                          className={`shrink-0 text-xs ${diff.className}`}
                        >
                          {challenge.difficulty}
                        </Badge>
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-1 sm:line-clamp-2">
                        {challenge.description}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {challenge.topics.map((topic) => (
                          <Badge key={topic} variant="outline" className="text-[10px]">
                            {topic}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3.5 w-3.5 shrink-0" />
                        <span>{challenge.timeLimit} min</span>
                        <span className="text-border">|</span>
                        <span>
                          {challenge.completedAt ? <FormattedDate dateStr={challenge.completedAt} /> : "—"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span
                          className={`text-sm font-semibold ${getScoreColor(
                            challenge.score ?? 0
                          )}`}
                        >
                          {challenge.score}%
                        </span>
                        <Button variant="ghost" size="sm" className="min-h-11 px-3">
                          Review
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>

          {/* Desktop: Table View (visible at lg+) */}
          <div className="hidden overflow-x-auto rounded-lg border border-border bg-card lg:block">
            {completedChallenges.length === 0 ? (
              <div className="flex h-24 items-center justify-center text-center text-sm text-muted-foreground">
                {hasActiveFilters
                  ? "No completed challenges match your filters."
                  : "No completed challenges yet."}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-40">Challenge</TableHead>
                    <TableHead className="min-w-25">Language</TableHead>
                    <TableHead className="min-w-22.5">Difficulty</TableHead>
                    <TableHead className="min-w-22.5 text-center">Time Limit</TableHead>
                    <TableHead className="min-w-17.5 text-center">Score</TableHead>
                    <TableHead className="min-w-25">Completed</TableHead>
                    <TableHead className="min-w-20 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completedChallenges.map((challenge) => {
                    const diff = difficultyConfig[challenge.difficulty];
                    return (
                      <TableRow key={challenge.id}>
                        <TableCell>
                          <p className="text-sm font-medium text-foreground">
                            {challenge.title}
                          </p>
                          <p className="max-w-50 truncate text-xs text-muted-foreground">
                            {challenge.description}
                          </p>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`text-xs ${languageColors[challenge.language] ?? ""}`}
                          >
                            {challenge.language}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={diff.variant}
                            className={`text-xs ${diff.className}`}
                          >
                            {challenge.difficulty}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" />
                            {challenge.timeLimit} min
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <span
                            className={`text-sm font-semibold ${getScoreColor(
                              challenge.score ?? 0
                            )}`}
                          >
                            {challenge.score}%
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="text-xs text-muted-foreground">
                            {challenge.completedAt
                              ? <FormattedDate dateStr={challenge.completedAt} />
                              : "—"}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            Review
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
