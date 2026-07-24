import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pipeline Details",
};

export default async function RecruiterPipelineDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div>
      <h1 className="mb-2 text-2xl font-semibold tracking-tight text-ink">
        Pipeline #{id}
      </h1>
      <p className="text-sm text-body">
        Pipeline details will appear here.
      </p>
    </div>
  );
}