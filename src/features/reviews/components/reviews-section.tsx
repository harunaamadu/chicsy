import { getProductReviews } from "../queries/get-product-reviews";
import { ReviewForm } from "./review-form";
import { ReviewList } from "./review-list";
import { ReviewSummary } from "./review-summary";

type Props = { productId: string; average: number; count: number };

export async function ReviewsSection({ productId, average, count }: Props) {
  const { reviews, distribution } = await getProductReviews(productId);

  return (
    <div className="relative grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
      <ReviewSummary
        average={average}
        count={count}
        distribution={distribution}
      />
      <div className="space-y-10">
        <ReviewList reviews={reviews} />
        <ReviewForm productId={productId} />
      </div>
    </div>
  );
}
