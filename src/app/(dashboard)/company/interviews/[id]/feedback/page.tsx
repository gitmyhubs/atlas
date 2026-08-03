"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Star,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Minus,
  User,
  Briefcase,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { PageHeader } from "@/components/ui/page-header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const interview = {
  id: "1",
  candidate: {
    name: "Sarah Chen",
    role: "Senior Frontend Developer",
    initials: "SC",
  },
  job: {
    title: "Senior Frontend Developer",
    department: "Engineering",
  },
  interview: {
    type: "Technical",
    date: "Jul 28, 2026",
    interviewer: "John Doe",
  },
};

type RatingCategory = "technical" | "communication" | "problemSolving" | "cultureFit";
type Recommendation = "hire" | "hold" | "reject" | "";

interface FeedbackData {
  technical: number;
  communication: number;
  problemSolving: number;
  cultureFit: number;
  comments: string;
  recommendation: Recommendation;
}

const ratingLabels: Record<number, string> = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

const categoryConfig: Record<RatingCategory, { title: string; description: string }> = {
  technical: {
    title: "Technical Skill",
    description: "Evaluate coding ability, system design, and domain expertise.",
  },
  communication: {
    title: "Communication",
    description: "Assess clarity of expression, active listening, and articulation.",
  },
  problemSolving: {
    title: "Problem Solving",
    description: "Review analytical thinking, approach to challenges, and solution quality.",
  },
  cultureFit: {
    title: "Culture Fit",
    description: "Gauge alignment with team values, work style, and company culture.",
  },
};

const recommendationOptions: {
  value: Recommendation;
  label: string;
  icon: typeof ThumbsUp;
}[] = [
  { value: "hire", label: "Hire", icon: ThumbsUp },
  { value: "hold", label: "Hold", icon: Minus },
  { value: "reject", label: "Reject", icon: ThumbsDown },
];

function StarRating({
  value,
  onChange,
  category,
}: {
  value: number;
  onChange: (val: number) => void;
  category: RatingCategory;
}) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onChange(star)}
            className="touch-target rounded-md p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label={`Rate ${star} out of 5 for ${categoryConfig[category].title}`}
          >
            <Star
              className={`size-5 transition-colors sm:size-6 ${
                star <= (hovered || value)
                  ? "fill-amber-400 text-amber-400"
                  : "fill-none text-muted-foreground/30"
              }`}
            />
          </button>
        ))}
      </div>
      {(hovered || value) > 0 && (
        <p className="text-xs text-muted-foreground">
          {ratingLabels[hovered || value]}
        </p>
      )}
    </div>
  );
}

export default function InterviewFeedbackPage() {
  const router = useRouter();
  const [feedback, setFeedback] = useState<FeedbackData>({
    technical: 0,
    communication: 0,
    problemSolving: 0,
    cultureFit: 0,
    comments: "",
    recommendation: "",
  });

  const updateRating = (category: RatingCategory, value: number) => {
    setFeedback((prev) => ({ ...prev, [category]: value }));
  };

  const updateComments = (value: string) => {
    setFeedback((prev) => ({ ...prev, comments: value }));
  };

  const updateRecommendation = (value: Recommendation) => {
    setFeedback((prev) => ({ ...prev, recommendation: value }));
  };

  const handleSave = () => {
    console.log("Feedback saved:", feedback);
  };

  const handleCancel = () => {
    router.push(`/company/interviews/${interview.id}`);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title={`Interview Feedback - ${interview.candidate.name}`}
        description={`${interview.job.title} · ${interview.interview.type}`}
        breadcrumb={
          <div className="mb-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link
              href="/company/interviews"
              className="transition-colors hover:text-foreground"
            >
              Interviews
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link
              href={`/company/interviews/${interview.id}`}
              className="transition-colors hover:text-foreground"
            >
              {interview.id}
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">Feedback</span>
          </div>
        }
        action={
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => router.push(`/company/interviews/${interview.id}`)}
            aria-label="Go back"
          >
            <ArrowLeft className="size-3.5" />
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-7">
        <div className="space-y-4 lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle>Candidate Summary</CardTitle>
              <CardDescription>
                Interview details for reference while providing feedback.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <User className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Candidate</p>
                    <p className="text-sm font-medium text-foreground">
                      {interview.candidate.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Briefcase className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Position</p>
                    <p className="text-sm font-medium text-foreground">
                      {interview.job.title}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Calendar className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Interview Date</p>
                    <p className="text-sm font-medium text-foreground">
                      {interview.interview.date}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {(
            Object.keys(categoryConfig) as RatingCategory[]
          ).map((category) => (
            <Card key={category}>
              <CardHeader>
                <CardTitle>{categoryConfig[category].title} Rating</CardTitle>
                <CardDescription>
                  {categoryConfig[category].description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <StarRating
                    value={feedback[category]}
                    onChange={(val) => updateRating(category, val)}
                    category={category}
                  />
                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <p className="text-xs text-muted-foreground">
                      {category === "technical" &&
                        "Consider depth of knowledge in relevant technologies, code quality, and architectural understanding."}
                      {category === "communication" &&
                        "Look at how well they explained complex concepts and responded to questions."}
                      {category === "problemSolving" &&
                        "Evaluate their approach to breaking down problems and arriving at solutions."}
                      {category === "cultureFit" &&
                        "Assess whether their values and working style align with the team."}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card>
            <CardHeader>
              <CardTitle>Comments</CardTitle>
              <CardDescription>
                Provide detailed notes about the interview and candidate performance.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="comments">Additional Comments</Label>
                <Textarea
                  id="comments"
                  placeholder="Share your observations, strengths, areas for improvement, and any other relevant feedback..."
                  value={feedback.comments}
                  onChange={(e) => updateComments(e.target.value)}
                  rows={6}
                  className="resize-y"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recommendation</CardTitle>
              <CardDescription>
                Select your overall hiring recommendation for this candidate.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {recommendationOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected = feedback.recommendation === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateRecommendation(option.value)}
                      className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                        isSelected
                          ? option.value === "hire"
                            ? "border-green-500 bg-green-50 dark:bg-green-950/30"
                            : option.value === "hold"
                              ? "border-amber-500 bg-amber-50 dark:bg-amber-950/30"
                              : "border-red-500 bg-red-50 dark:bg-red-950/30"
                          : "border-border bg-background hover:bg-muted/50"
                      }`}
                    >
                      <div
                        className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${
                          isSelected
                            ? option.value === "hire"
                              ? "bg-green-100 dark:bg-green-900/50"
                              : option.value === "hold"
                                ? "bg-amber-100 dark:bg-amber-900/50"
                                : "bg-red-100 dark:bg-red-900/50"
                            : "bg-muted"
                        }`}
                      >
                        <Icon
                          className={`size-5 ${
                            isSelected
                              ? option.value === "hire"
                                ? "text-green-600 dark:text-green-400"
                                : option.value === "hold"
                                  ? "text-amber-600 dark:text-amber-400"
                                  : "text-red-600 dark:text-red-400"
                              : "text-muted-foreground"
                          }`}
                        />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {option.label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {option.value === "hire" && "Move forward with offer"}
                          {option.value === "hold" && "Need more information"}
                          {option.value === "reject" && "Not a fit for this role"}
                        </p>
                      </div>
                      {isSelected && (
                        <CheckCircle2
                          className={`ml-auto size-5 shrink-0 ${
                            option.value === "hire"
                              ? "text-green-600 dark:text-green-400"
                              : option.value === "hold"
                                ? "text-amber-600 dark:text-amber-400"
                                : "text-red-600 dark:text-red-400"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Rating Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {(Object.keys(categoryConfig) as RatingCategory[]).map(
                (category) => (
                  <div key={category} className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                      {categoryConfig[category].title}
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`size-3.5 ${
                              star <= feedback[category]
                                ? "fill-amber-400 text-amber-400"
                                : "fill-none text-muted-foreground/30"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {feedback[category] > 0
                          ? `${feedback[category]}/5`
                          : "—"}
                      </span>
                    </div>
                  </div>
                )
              )}

              <hr className="border-border" />

              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-foreground">Recommendation</p>
                {feedback.recommendation ? (
                  <Badge
                    variant={
                      feedback.recommendation === "hire"
                        ? "default"
                        : feedback.recommendation === "hold"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {feedback.recommendation === "hire" && "Hire"}
                    {feedback.recommendation === "hold" && "Hold"}
                    {feedback.recommendation === "reject" && "Reject"}
                  </Badge>
                ) : (
                  <span className="text-xs text-muted-foreground">—</span>
                )}
              </div>

              <hr className="border-border" />

              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Progress</p>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{
                      width: `${
                        ((feedback.technical > 0 ? 1 : 0) +
                          (feedback.communication > 0 ? 1 : 0) +
                          (feedback.problemSolving > 0 ? 1 : 0) +
                          (feedback.cultureFit > 0 ? 1 : 0) +
                          (feedback.comments ? 1 : 0) +
                          (feedback.recommendation ? 1 : 0)) *
                        (100 / 6)
                      }%`,
                    }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {Math.round(
                    ((feedback.technical > 0 ? 1 : 0) +
                      (feedback.communication > 0 ? 1 : 0) +
                      (feedback.problemSolving > 0 ? 1 : 0) +
                      (feedback.cultureFit > 0 ? 1 : 0) +
                      (feedback.comments ? 1 : 0) +
                      (feedback.recommendation ? 1 : 0)) *
                      (100 / 6)
                  )}
                  % complete
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                className="w-full"
                onClick={handleSave}
                disabled={
                  feedback.technical === 0 ||
                  feedback.communication === 0 ||
                  feedback.problemSolving === 0 ||
                  feedback.cultureFit === 0 ||
                  !feedback.recommendation
                }
              >
                <MessageSquare className="size-4" />
                Save Feedback
              </Button>
              <Button variant="outline" className="w-full" onClick={handleCancel}>
                Cancel
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
