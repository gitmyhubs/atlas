"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  MessageSquare,
  Code,
  Bot,
  CheckCircle,
  Circle,
  ArrowRight,
  Sparkles,
  Target,
  TrendingUp,
  Brain,
  Lightbulb,
  Play,
  ChevronRight,
  Star,
  Zap,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { ProgressCard } from "@/components/dashboard/widgets/progress-card";
import { RecentList } from "@/components/dashboard/widgets/recent-list";
import { cn } from "@/lib/utils";

const roadmapSteps = [
  {
    id: "1",
    title: "Data Structures & Algorithms",
    description: "Arrays, trees, graphs, sorting, and searching",
    progress: 85,
    status: "in-progress" as const,
    totalLessons: 24,
    completedLessons: 20,
  },
  {
    id: "2",
    title: "System Design",
    description: "Scalability, databases, caching, and architecture",
    progress: 60,
    status: "in-progress" as const,
    totalLessons: 18,
    completedLessons: 11,
  },
  {
    id: "3",
    title: "Behavioral Questions",
    description: "STAR method, leadership principles, conflict resolution",
    progress: 40,
    status: "in-progress" as const,
    totalLessons: 12,
    completedLessons: 5,
  },
  {
    id: "4",
    title: "Frontend Fundamentals",
    description: "React, CSS, JavaScript, and browser APIs",
    progress: 100,
    status: "completed" as const,
    totalLessons: 20,
    completedLessons: 20,
  },
  {
    id: "5",
    title: "DevOps & Cloud",
    description: "CI/CD, Docker, AWS basics, monitoring",
    progress: 15,
    status: "not-started" as const,
    totalLessons: 16,
    completedLessons: 2,
  },
];

const interviewQuestions = [
  {
    id: "1",
    question: "Explain the difference between `var`, `let`, and `const` in JavaScript.",
    category: "JavaScript",
    difficulty: "Easy",
    timesAsked: 342,
    successRate: 89,
  },
  {
    id: "2",
    question: "How does the virtual DOM work in React, and why is it used?",
    category: "React",
    difficulty: "Medium",
    timesAsked: 287,
    successRate: 72,
  },
  {
    id: "3",
    question: "Design a URL shortener like bit.ly. Discuss the architecture.",
    category: "System Design",
    difficulty: "Hard",
    timesAsked: 198,
    successRate: 45,
  },
  {
    id: "4",
    question: "What is the time complexity of quicksort in the average and worst case?",
    category: "Algorithms",
    difficulty: "Medium",
    timesAsked: 256,
    successRate: 68,
  },
  {
    id: "5",
    question: "Describe a time when you had to resolve a conflict within your team.",
    category: "Behavioral",
    difficulty: "Medium",
    timesAsked: 412,
    successRate: 81,
  },
];

const practiceProblems = [
  {
    id: "1",
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays & Hashing",
    acceptanceRate: 49,
    solved: true,
  },
  {
    id: "2",
    title: "Valid Parentheses",
    difficulty: "Easy",
    topic: "Stack",
    acceptanceRate: 40,
    solved: true,
  },
  {
    id: "3",
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    topic: "Linked Lists",
    acceptanceRate: 62,
    solved: false,
  },
  {
    id: "4",
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    topic: "Trees & BFS",
    acceptanceRate: 63,
    solved: false,
  },
  {
    id: "5",
    title: "LRU Cache",
    difficulty: "Medium",
    topic: "Design",
    acceptanceRate: 41,
    solved: false,
  },
  {
    id: "6",
    title: "Trapping Rain Water",
    difficulty: "Hard",
    topic: "Two Pointers",
    acceptanceRate: 58,
    solved: false,
  },
];

const aiPracticeTopics = [
  {
    id: "1",
    title: "Mock Technical Interview",
    description: "Practice coding problems with an AI interviewer that adapts to your skill level.",
    icon: Brain,
    sessions: 12,
    rating: 4.8,
  },
  {
    id: "2",
    title: "System Design Discussion",
    description: "Walk through system design scenarios with AI-guided feedback.",
    icon: Target,
    sessions: 8,
    rating: 4.6,
  },
  {
    id: "3",
    title: "Behavioral Q&A Practice",
    description: "Rehearse behavioral questions with real-time AI feedback on your responses.",
    icon: MessageSquare,
    sessions: 5,
    rating: 4.7,
  },
  {
    id: "4",
    title: "Code Review Simulation",
    description: "Submit code and receive AI-powered review feedback similar to a real interview.",
    icon: Code,
    sessions: 3,
    rating: 4.5,
  },
];

const recentlyViewed = [
  {
    id: "1",
    title: "React Hooks Deep Dive",
    description: "Article",
    badge: "Article",
    badgeVariant: "secondary" as const,
    timestamp: "2h ago",
  },
  {
    id: "2",
    title: "System Design: Chat Application",
    description: "Video",
    badge: "Video",
    badgeVariant: "default" as const,
    timestamp: "5h ago",
  },
  {
    id: "3",
    title: "Two Sum - Optimized Solutions",
    description: "Problem",
    badge: "Problem",
    badgeVariant: "outline" as const,
    timestamp: "1d ago",
  },
  {
    id: "4",
    title: "Behavioral: Conflict Resolution",
    description: "Guide",
    badge: "Guide",
    badgeVariant: "secondary" as const,
    timestamp: "2d ago",
  },
];

const allRecommendedTopics = [
  {
    id: "1",
    title: "GraphQL vs REST",
    reason: "Popular in system design interviews",
    icon: Lightbulb,
    difficulty: "Medium",
  },
  {
    id: "2",
    title: "Database Indexing Strategies",
    reason: "Frequently asked at top companies",
    icon: Database,
    difficulty: "Medium",
  },
  {
    id: "3",
    title: "Concurrency Patterns in Go",
    reason: "Based on your backend interests",
    icon: Zap,
    difficulty: "Hard",
  },
  {
    id: "4",
    title: "React Server Components",
    reason: "Trending in frontend interviews",
    icon: Star,
    difficulty: "Medium",
  },
  {
    id: "5",
    title: "REST API Design Best Practices",
    reason: "Common in full-stack interviews",
    icon: Lightbulb,
    difficulty: "Easy",
  },
  {
    id: "6",
    title: "Kubernetes vs Docker Swarm",
    reason: "DevOps interview staple",
    icon: Target,
    difficulty: "Hard",
  },
  {
    id: "7",
    title: "CSS Grid vs Flexbox",
    reason: "Frequently tested in frontend roles",
    icon: Code,
    difficulty: "Easy",
  },
  {
    id: "8",
    title: "Microservices Communication Patterns",
    reason: "System design favorite",
    icon: Zap,
    difficulty: "Hard",
  },
];

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function getInitialRecommendedTopics() {
  return shuffleArray(allRecommendedTopics).slice(0, 4);
}

function Database({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
}

export default function PreparationPage() {
  const router = useRouter();
  const [recommendedTopics, setRecommendedTopics] = useState(getInitialRecommendedTopics);

  const handleRefresh = useCallback(() => {
    setRecommendedTopics(getInitialRecommendedTopics());
  }, []);

  return (
    <div className="space-y-4 sm:space-y-6 overflow-x-hidden">
      <PageHeader
        title="Candidate Preparation"
        description="Prepare for interviews with curated learning resources, practice problems, and AI-powered mock sessions."
        action={
          <Button
            className="min-h-11 min-w-11"
            onClick={() => router.push("/candidate/mock-interviews")}
          >
            <Sparkles className="h-4 w-4" />
            Start AI Practice
          </Button>
        }
      />

      {/* Learning Roadmap */}
      <section className="space-y-4 overflow-hidden">
        <SectionHeader
          title="Learning Roadmap"
          description="Your personalized path to interview readiness"
          action={
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11 min-w-11"
              onClick={() => router.push("/candidate/coding-practice")}
            >
              View Full Roadmap
              <ArrowRight className="h-3 w-3" />
            </Button>
          }
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
          {roadmapSteps.map((step) => (
            <Card key={step.id} className="relative overflow-hidden">
              <CardContent className="space-y-3 p-3 sm:p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {step.status === "completed" ? (
                      <CheckCircle className="h-4 w-4 shrink-0 text-success sm:h-5 sm:w-5" />
                    ) : step.status === "in-progress" ? (
                      <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-primary sm:h-5 sm:w-5">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary sm:h-2 sm:w-2" />
                      </div>
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-muted-foreground sm:h-5 sm:w-5" />
                    )}
                    <h3 className="text-xs font-medium text-foreground sm:text-sm">
                      {step.title}
                    </h3>
                  </div>
                  {step.status === "completed" && (
                    <Badge variant="secondary" className="shrink-0 text-[10px] sm:text-xs">Done</Badge>
                  )}
                  {step.status === "in-progress" && (
                    <Badge className="shrink-0 text-[10px] sm:text-xs">In Progress</Badge>
                  )}
                </div>
                <p className="text-[11px] text-muted-foreground sm:text-xs">
                  {step.description}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs">
                    <span className="text-muted-foreground">
                      {step.completedLessons}/{step.totalLessons} lessons
                    </span>
                    <span className="font-medium text-foreground">
                      {step.progress}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted sm:h-2">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-300",
                        step.status === "completed"
                          ? "bg-success"
                          : "bg-primary"
                      )}
                      style={{ width: `${step.progress}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Interview Questions + Practice Problems side by side */}
      <div className="grid gap-4 overflow-hidden lg:grid-cols-2">
        {/* Interview Questions */}
        <section className="space-y-4 overflow-hidden">
          <SectionHeader
            title="Interview Questions"
            description="Common questions from recent interviews"
            action={
              <Button
                variant="ghost"
                size="sm"
                className="min-h-11 min-w-11"
                onClick={() => router.push("/candidate/mock-interviews")}
              >
                Browse All
                <ChevronRight className="h-3 w-3" />
              </Button>
            }
          />
          <Card className="overflow-hidden">
            <CardContent className="space-y-1 p-2 sm:p-4">
              {interviewQuestions.map((q) => (
                <div
                  key={q.id}
                  className="group flex items-start gap-2 rounded-lg p-2 transition-colors hover:bg-muted/50 sm:items-start sm:gap-3 sm:px-3 sm:py-3"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-xs font-medium text-foreground leading-snug sm:text-sm">
                      {q.question}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <Badge
                        variant="outline"
                        className="text-[9px] sm:text-[10px]"
                      >
                        {q.category}
                      </Badge>
                      <span
                        className={cn(
                          "text-[9px] font-medium sm:text-[10px]",
                          q.difficulty === "Easy" && "text-success",
                          q.difficulty === "Medium" && "text-warning",
                          q.difficulty === "Hard" && "text-error"
                        )}
                      >
                        {q.difficulty}
                      </span>
                      <span className="text-[9px] text-muted-foreground sm:text-[10px]">
                        {q.timesAsked} asked
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="text-xs font-medium text-foreground">
                      {q.successRate}%
                    </span>
                    <p className="text-[9px] text-muted-foreground sm:text-[10px]">
                      success
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Practice Problems */}
        <section className="space-y-4 overflow-hidden">
          <SectionHeader
            title="Practice Problems"
            description="Sharpen your coding skills"
            action={
              <Button
                variant="ghost"
                size="sm"
                className="min-h-11 min-w-11"
                onClick={() => router.push("/candidate/coding-practice")}
              >
                View All
                <ChevronRight className="h-3 w-3" />
              </Button>
            }
          />
          <Card className="overflow-hidden">
            <CardContent className="space-y-1 p-2 sm:p-4">
              {practiceProblems.map((problem) => (
                <div
                  key={problem.id}
                  className="group flex items-center gap-2 rounded-lg p-2 transition-colors hover:bg-muted/50 sm:items-center sm:gap-3 sm:px-3 sm:py-3"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                    {problem.solved ? (
                      <CheckCircle className="h-4 w-4 text-success" />
                    ) : (
                      <Circle className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-foreground sm:text-sm">
                      {problem.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span
                        className={cn(
                          "text-[9px] font-medium sm:text-[10px]",
                          problem.difficulty === "Easy" && "text-success",
                          problem.difficulty === "Medium" && "text-warning",
                          problem.difficulty === "Hard" && "text-error"
                        )}
                      >
                        {problem.difficulty}
                      </span>
                      <span className="text-[9px] text-muted-foreground sm:text-[10px]">
                        {problem.topic}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="text-xs text-muted-foreground">
                      {problem.acceptanceRate}%
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="shrink-0 min-h-11 min-w-11 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                    onClick={() => router.push("/candidate/coding-practice")}
                  >
                    <Play className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>

      {/* AI Practice */}
      <section className="space-y-4 overflow-hidden">
        <SectionHeader
          title="AI Practice"
          description="Simulate real interview scenarios with AI-powered feedback"
          action={
            <Button
              size="sm"
              className="min-h-11 min-w-11"
              onClick={() => router.push("/candidate/mock-interviews")}
            >
              <Sparkles className="h-3 w-3" />
              New Session
            </Button>
          }
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {aiPracticeTopics.map((topic) => (
            <Card
              key={topic.id}
              className="group cursor-pointer transition-shadow hover:shadow-md"
              onClick={() => router.push("/candidate/mock-interviews")}
            >
              <CardContent className="space-y-3 p-3 sm:p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <topic.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-medium text-foreground sm:text-sm">
                    {topic.title}
                  </h3>
                  <p className="text-[11px] text-muted-foreground line-clamp-2 sm:text-xs">
                    {topic.description}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground sm:text-xs">
                    {topic.sessions} sessions
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-warning text-warning" />
                    <span className="text-xs font-medium text-foreground">
                      {topic.rating}
                    </span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full min-h-11"
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push("/candidate/mock-interviews");
                  }}
                >
                  Start Practice
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Recently Viewed + Recommended Topics */}
      <div className="grid gap-4 overflow-hidden lg:grid-cols-2">
        {/* Recently Viewed */}
        <section className="space-y-4 overflow-hidden">
          <SectionHeader
            title="Recently Viewed"
            description="Continue where you left off"
          />
          <RecentList
            title=""
            items={recentlyViewed}
            viewAllHref="/candidate/coding-practice"
          />
        </section>

        {/* Recommended Topics */}
        <section className="space-y-4 overflow-hidden">
          <SectionHeader
            title="Recommended Topics"
            description="Personalized suggestions based on your profile"
            action={
              <Button
                variant="ghost"
                size="sm"
                className="min-h-11 min-w-11"
                onClick={handleRefresh}
              >
                Refresh
                <TrendingUp className="h-3 w-3" />
              </Button>
            }
          />
          <Card className="overflow-hidden">
            <CardContent className="space-y-2 p-2 sm:p-4">
              {recommendedTopics.map((topic) => (
                <div
                  key={topic.id}
                  className="group flex items-center gap-2 rounded-lg p-2 transition-colors hover:bg-muted/50 sm:items-center sm:gap-3 sm:px-3 sm:py-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <topic.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-foreground sm:text-sm">
                      {topic.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground sm:text-xs">
                      {topic.reason}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <span
                      className={cn(
                        "text-[9px] font-medium sm:text-[10px]",
                        topic.difficulty === "Easy" && "text-success",
                        topic.difficulty === "Medium" && "text-warning",
                        topic.difficulty === "Hard" && "text-error"
                      )}
                    >
                      {topic.difficulty}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="shrink-0 min-h-11 min-w-11 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                    onClick={() => router.push("/candidate/coding-practice")}
                  >
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Progress Tracker */}
      <section className="space-y-4 overflow-hidden">
        <SectionHeader
          title="Progress Tracker"
          description="Your overall preparation metrics"
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          <ProgressCard
            title="Overall Completion"
            value={62}
            max={100}
            description="Across all roadmap topics"
          />
          <ProgressCard
            title="Problems Solved"
            value={2}
            max={6}
            description="2 of 6 assigned problems"
          />
          <ProgressCard
            title="AI Sessions Done"
            value={28}
            max={40}
            description="Target: 40 sessions"
          />
          <ProgressCard
            title="Questions Practiced"
            value={18}
            max={25}
            description="18 of 25 recommended"
          />
        </div>

        {/* Weekly Summary */}
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Weekly Summary</CardTitle>
          </CardHeader>
          <CardContent className="p-3 sm:p-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <BookOpen className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-foreground sm:text-lg">4.5h</p>
                    <p className="text-[11px] text-muted-foreground sm:text-xs">Study time</p>
                  </div>
                </div>
                <p className="text-[11px] text-success sm:text-xs">+1.2h from last week</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-success/10">
                    <Code className="h-4 w-4 text-success" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-foreground sm:text-lg">12</p>
                    <p className="text-[11px] text-muted-foreground sm:text-xs">Problems solved</p>
                  </div>
                </div>
                <p className="text-[11px] text-success sm:text-xs">+4 from last week</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet/10">
                    <Bot className="h-4 w-4 text-violet" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-foreground sm:text-lg">7</p>
                    <p className="text-[11px] text-muted-foreground sm:text-xs">AI sessions</p>
                  </div>
                </div>
                <p className="text-[11px] text-success sm:text-xs">+2 from last week</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
