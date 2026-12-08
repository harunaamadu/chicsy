import { RatingStars } from "@/components/shared/rating-stars";

type Props = {
  average: number;
  count: number;
  distribution: Record<number, number>;
};

export function ReviewSummary({ average, count, distribution }: Props) {
  return (
    <div className="space-y-4 rounded-xl border p-5 h-fit">
      <div className="flex items-center gap-4">
        <p className="font-bold text-5xl font-mono tabular-nums">
          {average.toFixed(1)}
        </p>
        <div className="space-y-1">
          <RatingStars rating={average} />
          <p className="text-xs text-muted-foreground">
            Based on {count} review{count === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <ul className="space-y-2">
        {[5, 4, 3, 2, 1].map((star) => {
          const n = distribution[star] ?? 0;
          const pct = count ? (n / count) * 100 : 0;
          return (
            <li key={star} className="flex items-center gap-3 text-xs">
              <span className="w-6 tabular-nums">{star} ★</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <span
                  className="block h-full rounded-full bg-primary transition-all"
                  style={{ width: `${pct}%` }}
                />
              </span>
              <span className="w-6 text-right tabular-nums text-muted-foreground">
                {n}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
