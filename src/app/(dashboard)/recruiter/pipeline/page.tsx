import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pipeline",
  description: "Your recruitment pipeline.",
};

const pipelineStages = [
  {
    title: "Applied",
    count: 142,
    candidates: [
      { name: "Jordan Lee", role: "Full Stack Dev", initials: "JL" },
      { name: "Taylor Swift", role: "Frontend Dev", initials: "TS" },
      { name: "Morgan Davis", role: "Backend Dev", initials: "MD" },
    ],
  },
  {
    title: "Screening",
    count: 45,
    candidates: [
      { name: "Sarah Chen", role: "Senior Frontend", initials: "SC" },
      { name: "Alex Kim", role: "Backend Dev", initials: "AK" },
    ],
  },
  {
    title: "Interview",
    count: 18,
    candidates: [
      { name: "Marcus Johnson", role: "Product Manager", initials: "MJ" },
      { name: "Priya Patel", role: "DevOps Eng", initials: "PP" },
    ],
  },
  {
    title: "Offer",
    count: 8,
    candidates: [
      { name: "Emily Rodriguez", role: "UX Designer", initials: "ER" },
    ],
  },
];

export default function RecruiterPipelinePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Pipeline"
        description="Track candidates through your hiring pipeline."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pipelineStages.map((stage) => (
          <Card key={stage.title}>
            <CardContent className="p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-medium text-foreground">{stage.title}</h3>
                <Badge variant="secondary">{stage.count}</Badge>
              </div>
              <div className="space-y-2">
                {stage.candidates.map((candidate) => (
                  <div key={candidate.name} className="flex items-center gap-2 rounded-md border border-border p-2">
                    <Avatar size="sm">
                      <AvatarFallback>{candidate.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-foreground">{candidate.name}</p>
                      <p className="truncate text-[11px] text-muted-foreground">{candidate.role}</p>
                    </div>
                  </div>
                ))}
              </div>
              {stage.count > stage.candidates.length && (
                <Button variant="ghost" size="sm" className="mt-2 w-full">
                  +{stage.count - stage.candidates.length} more
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
