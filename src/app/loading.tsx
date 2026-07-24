export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex items-center gap-3">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-hairline border-t-ink" />
        <span className="text-sm text-mute">Loading...</span>
      </div>
    </div>
  );
}
