import { clsx } from "clsx";

export function Skeleton({ className = "" }) {
  return (
    <div className={clsx("animate-shimmer rounded-lg bg-gray-200", className)} />
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-white p-6 space-y-4">
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
}
