import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

export function RatingStars({
  rating,
  className,
}: {
  rating: number;
  className?: string;
}) {
  const percent = Math.max(0, Math.min(100, (rating / 5) * 100));
  const row = (filled: boolean) =>
    Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={cn(
          "size-4 shrink-0",
          filled ? "fill-amber-400 text-amber-300" : "text-muted-foreground/30",
        )}
        aria-hidden
      />
    ));

  return (
    <span
      role="img"
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
      className={cn("relative inline-flex", className)}
    >
      <span className="flex">{row(false)}</span>
      <span
        className="absolute inset-y-0 left-0 flex overflow-hidden"
        style={{ width: `${percent}%` }}
      >
        {row(true)}
      </span>
    </span>
  );
}
