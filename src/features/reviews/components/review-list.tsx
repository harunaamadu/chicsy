import { BadgeCheck } from "lucide-react";

import { RatingStars } from "@/components/shared/rating-stars";

type Review = {
  id: string;
  rating: number;
  title: string | null;
  body: string;
  isVerifiedPurchase: boolean;
  author: string;
  createdAt: string;
};

const date = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        No reviews yet. Be the first to share your thoughts.
      </p>
    );
  }

  return (
    <ul className="divide-y">
      {reviews.map((r) => (
        <li key={r.id} className="space-y-2 py-5 first:pt-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <RatingStars rating={r.rating} />
            <span className="text-sm font-medium">{r.author}</span>
            {r.isVerifiedPurchase && (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-600">
                <BadgeCheck className="size-3.5" aria-hidden /> Verified
                purchase
              </span>
            )}
            <time
              dateTime={r.createdAt}
              className="text-xs text-muted-foreground"
            >
              {date.format(new Date(r.createdAt))}
            </time>
          </div>
          {r.title && <h3 className="text-sm font-semibold">{r.title}</h3>}
          <p className="text-sm leading-relaxed text-muted-foreground">
            {r.body}
          </p>
        </li>
      ))}
    </ul>
  );
}
