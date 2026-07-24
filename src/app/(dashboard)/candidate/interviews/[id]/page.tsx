import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interview Details",
};

export default async function CandidateInterviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="space-y-4 overflow-x-hidden">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        Interview #{id}
      </h1>
      <p className="text-sm text-muted-foreground">
        Interview details will appear here.
      </p>
    </div>
  );
}