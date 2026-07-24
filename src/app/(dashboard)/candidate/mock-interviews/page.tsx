"use client";

import { useState, useMemo } from "react";
import {
  Clock,
  Play,
  CheckCircle,
  Target,
  Zap,
  Timer,
  BarChart3,
  Sparkles,
  Filter,
  X,
  ChevronDown,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const stats = [
  {
    title: "Completed",
    value: "12",
    change: 3,
    changeLabel: "vs last month",
    icon: CheckCircle,
  },
  {
    title: "Average Score",
    value: "82%",
    change: 5,
    changeLabel: "vs last month",
    icon: Target,
  },
  {
    title: "Current Streak",
    value: "5",
    change: 2,
    changeLabel: "vs last week",
    icon: Zap,
  },
  {
    title: "Practice Time",
    value: "8.5h",
    change: 1.5,
    changeLabel: "vs last month",
    icon: Timer,
  },
];

const mockInterviews = [
  {
    id: "1",
    title: "React Fundamentals",
    description:
      "Test your knowledge of React hooks, state management, component lifecycle, and JSX patterns.",
    difficulty: "Easy",
    techStack: ["React", "TypeScript", "JSX"],
    duration: "30 min",
  },
  {
    id: "2",
    title: "Node.js Backend Design",
    description:
      "Build and design RESTful APIs with Express, middleware patterns, error handling, and database integration.",
    difficulty: "Medium",
    techStack: ["Node.js", "Express", "PostgreSQL"],
    duration: "45 min",
  },
  {
    id: "3",
    title: "System Design — URL Shortener",
    description:
      "Design a scalable URL shortening service covering hashing, caching, database schema, and API design.",
    difficulty: "Hard",
    techStack: ["System Design", "Redis", "Distributed Systems"],
    duration: "60 min",
  },
  {
    id: "4",
    title: "TypeScript Advanced Types",
    description:
      "Deep dive into generics, conditional types, mapped types, type guards, and utility types.",
    difficulty: "Medium",
    techStack: ["TypeScript", "JavaScript"],
    duration: "35 min",
  },
  {
    id: "5",
    title: "SQL Query Optimization",
    description:
      "Write efficient SQL queries, understand indexing strategies, query plans, and performance tuning.",
    difficulty: "Hard",
    techStack: ["SQL", "PostgreSQL", "Database"],
    duration: "45 min",
  },
  {
    id: "6",
    title: "CSS Layout & Responsive Design",
    description:
      "Master Flexbox, CSS Grid, media queries, and modern responsive design techniques.",
    difficulty: "Easy",
    techStack: ["CSS", "HTML", "Responsive Design"],
    duration: "25 min",
  },
];

const previousAttempts = [
  {
    id: "1",
    title: "React Fundamentals",
    techStack: ["React", "TypeScript"],
    difficulty: "Easy",
    score: 92,
    duration: "28 min",
    date: "Jul 7, 2026",
  },
  {
    id: "2",
    title: "Node.js Backend Design",
    techStack: ["Node.js", "Express"],
    difficulty: "Medium",
    score: 78,
    duration: "42 min",
    date: "Jul 5, 2026",
  },
  {
    id: "3",
    title: "TypeScript Advanced Types",
    techStack: ["TypeScript"],
    difficulty: "Medium",
    score: 85,
    duration: "33 min",
    date: "Jul 3, 2026",
  },
  {
    id: "4",
    title: "System Design — URL Shortener",
    techStack: ["System Design", "Redis"],
    difficulty: "Hard",
    score: 68,
    duration: "58 min",
    date: "Jun 28, 2026",
  },
  {
    id: "5",
    title: "React Fundamentals",
    techStack: ["React", "TypeScript"],
    difficulty: "Easy",
    score: 88,
    duration: "29 min",
    date: "Jun 25, 2026",
  },
];

type Difficulty = "Easy" | "Medium" | "Hard";

const difficultyColors: Record<string, string> = {
  Easy: "bg-success/10 text-success",
  Medium: "bg-warning/10 text-warning",
  Hard: "bg-error/10 text-error",
};

const allDifficulties: Difficulty[] = ["Easy", "Medium", "Hard"];
const allTechStacks = [
  ...new Set(mockInterviews.flatMap((i) => i.techStack)),
].sort();

const feedbackData = {
  score: 85,
  breakdown: [
    { label: "Communication", score: 90 },
    { label: "Technical Accuracy", score: 82 },
    { label: "Problem Solving", score: 88 },
    { label: "Code Quality", score: 78 },
  ],
  strengths: [
    "Clear explanation of React component patterns",
    "Good understanding of hook lifecycle",
    "Strong problem-solving approach",
  ],
  improvements: [
    "Consider edge cases in state management",
    "Optimize re-render explanations with useMemo examples",
  ],
};

function getScoreColor(score: number) {
  if (score >= 80) return "text-success";
  if (score >= 60) return "text-warning";
  return "text-error";
}

export default function CandidateMockInterviewsPage() {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<Difficulty | null>(null);
  const [selectedTechStack, setSelectedTechStack] = useState<string | null>(
    null
  );
  const [showFilters, setShowFilters] = useState(false);

  const filteredInterviews = useMemo(() => {
    return mockInterviews.filter((interview) => {
      if (selectedDifficulty && interview.difficulty !== selectedDifficulty)
        return false;
      if (
        selectedTechStack &&
        !interview.techStack.includes(selectedTechStack)
      )
        return false;
      return true;
    });
  }, [selectedDifficulty, selectedTechStack]);

  const hasActiveFilters =
    selectedDifficulty !== null || selectedTechStack !== null;
  const activeFilterCount =
    (selectedDifficulty ? 1 : 0) + (selectedTechStack ? 1 : 0);

  function clearFilters() {
    setSelectedDifficulty(null);
    setSelectedTechStack(null);
  }

  function removeFilter(type: "difficulty" | "techStack") {
    if (type === "difficulty") setSelectedDifficulty(null);
    if (type === "techStack") setSelectedTechStack(null);
  }

  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHeader
        title="Mock Interviews"
        description="Practice with AI-powered mock interviews to sharpen your skills."
        action={
          <Button className="min-h-11 gap-1.5">
            <Play className="size-3.5" />
            Quick Practice
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="space-y-2.5 sm:space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={showFilters ? "default" : "outline"}
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="min-h-11 gap-1.5 px-3"
          >
            <Filter className="size-3.5" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/10 px-1.5 text-xs text-primary">
                {activeFilterCount}
              </span>
            )}
          </Button>

          <div className="relative">
            <select
              value={selectedTechStack ?? ""}
              onChange={(e) => setSelectedTechStack(e.target.value || null)}
              className="min-h-11 appearance-none rounded-lg border border-border bg-background px-3 pr-8 text-sm text-foreground transition-colors hover:bg-muted focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/50"
            >
              <option value="">All Tech Stacks</option>
              {allTechStacks.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="min-h-11 gap-1 px-2 text-xs"
            >
              <X className="size-3.5" />
              Clear all
            </Button>
          )}
        </div>

        {showFilters && (
          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-muted/50 p-2.5 sm:p-3">
            <span className="text-xs font-medium text-muted-foreground">
              Difficulty:
            </span>
            {allDifficulties.map((diff) => {
              const isSelected = selectedDifficulty === diff;
              return (
                <button
                  key={diff}
                  onClick={() =>
                    setSelectedDifficulty(isSelected ? null : diff)
                  }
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
                  <X className="size-3" />
                </button>
              </Badge>
            )}
            {selectedTechStack && (
              <Badge variant="secondary" className="gap-1 pr-1">
                {selectedTechStack}
                <button
                  onClick={() => removeFilter("techStack")}
                  className="ml-0.5 rounded-full p-0.5 hover:bg-muted"
                  aria-label={`Remove ${selectedTechStack} filter`}
                >
                  <X className="size-3" />
                </button>
              </Badge>
            )}
          </div>
        )}
      </div>

      <div>
        <div className="mb-3 sm:mb-4">
          <h2 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
            Available Mock Interviews
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Choose an interview to practice with.
          </p>
        </div>
        {filteredInterviews.length === 0 ? (
          <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 text-center text-sm text-muted-foreground">
            {hasActiveFilters
              ? "No interviews match your filters. Try adjusting your filters."
              : "No interviews available."}
            {hasActiveFilters && (
              <Button
                size="sm"
                variant="ghost"
                onClick={clearFilters}
                className="ml-2 min-h-11"
              >
                <X className="mr-1 size-3.5" />
                Clear Filters
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {filteredInterviews.map((interview) => (
              <Card key={interview.id} className="overflow-hidden">
                <CardHeader className="pb-2 sm:pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-sm sm:text-base">
                      {interview.title}
                    </CardTitle>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColors[interview.difficulty]}`}
                    >
                      {interview.difficulty}
                    </span>
                  </div>
                  <CardDescription className="text-xs line-clamp-2">
                    {interview.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 px-3 sm:space-y-4 sm:px-4">
                  <div className="flex flex-wrap gap-1">
                    {interview.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-[10px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="size-3.5" />
                      {interview.duration}
                    </div>
                    <Button size="sm" className="min-h-11 gap-1.5 px-3">
                      <Play className="size-3" />
                      Start
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="mb-3 sm:mb-4">
          <h2 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
            Previous Attempts
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Review your past mock interview performance.
          </p>
        </div>
        <div className="space-y-2.5 md:hidden sm:space-y-3">
          {previousAttempts.map((attempt) => (
            <div
              key={attempt.id}
              className="rounded-lg border border-border bg-card p-3 space-y-2 sm:p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {attempt.title}
                  </p>
                  <div className="mt-0.5 flex flex-wrap gap-1">
                    {attempt.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-[10px]"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <span
                  className={`text-sm font-medium shrink-0 ${getScoreColor(attempt.score)}`}
                >
                  {attempt.score}%
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${difficultyColors[attempt.difficulty]}`}
                >
                  {attempt.difficulty}
                </span>
                <span>{attempt.duration}</span>
                <span className="text-border">|</span>
                <span>{attempt.date}</span>
              </div>
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  className="min-h-11 px-3"
                  onClick={() => setFeedbackOpen(true)}
                >
                  <BarChart3 className="mr-1 size-3.5" />
                  View Feedback
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden overflow-x-auto rounded-lg border border-border bg-card md:block">
          <Table className="min-w-150">
            <TableHeader>
              <TableRow>
                <TableHead>Interview</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Feedback</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {previousAttempts.map((attempt) => (
                <TableRow key={attempt.id}>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {attempt.title}
                      </p>
                      <div className="mt-0.5 flex flex-wrap gap-1">
                        {attempt.techStack.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="text-[10px]"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${difficultyColors[attempt.difficulty]}`}
                    >
                      {attempt.difficulty}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`text-sm font-medium ${getScoreColor(attempt.score)}`}
                    >
                      {attempt.score}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {attempt.duration}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs text-muted-foreground">
                      {attempt.date}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="min-h-11"
                      onClick={() => setFeedbackOpen(true)}
                    >
                      <BarChart3 className="mr-1 size-3.5" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={feedbackOpen} onOpenChange={setFeedbackOpen}>
        <DialogContent className="sm:max-w-md md:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="size-4 text-violet" />
              AI Feedback
            </DialogTitle>
            <DialogDescription>
              React Fundamentals — Score: {feedbackData.score}%
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 sm:space-y-5">
            <div className="space-y-3">
              {feedbackData.breakdown.map((item) => (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground sm:text-sm">
                      {item.label}
                    </span>
                    <span
                      className={`text-xs font-medium sm:text-sm ${getScoreColor(item.score)}`}
                    >
                      {item.score}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground">
                Strengths
              </h4>
              <ul className="space-y-1.5">
                {feedbackData.strengths.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-muted-foreground sm:text-sm"
                  >
                    <CheckCircle className="mt-0.5 size-3.5 shrink-0 text-success" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground">
                Areas for Improvement
              </h4>
              <ul className="space-y-1.5">
                {feedbackData.improvements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-muted-foreground sm:text-sm"
                  >
                    <Target className="mt-0.5 size-3.5 shrink-0 text-warning" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="flex items-start gap-2">
                <Sparkles className="mt-0.5 size-3.5 shrink-0 text-violet" />
                <p className="text-xs text-muted-foreground">
                  Detailed AI analysis with code review and personalized
                  recommendations coming soon.
                </p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <DialogClose render={<Button variant="outline" size="sm" className="min-h-11" />}>
              Close
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
