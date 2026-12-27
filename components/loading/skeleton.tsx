import { cn } from "@/lib/utils";

// Decorative only; each loading screen has one LoadingStatus for screen readers.
export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("skeleton-shimmer block", className)}
    />
  );
}

export function LoadingStatus({ message }: { message: string }) {
  return (
    <p role="status" className="sr-only">
      {message}
    </p>
  );
}
