import { getProducts, type ShopPreset } from "../queries/get-products";
import type { ProductFilters } from "../schemas/product-filters.schema";

type Props = {
  filters: ProductFilters;
  category?: string;
  preset?: ShopPreset;
};

export async function ResultCount(props: Props) {
  const { total, page, perPage } = await getProducts(props); // same cached call as the grid

  if (total === 0)
    return <p className="text-sm text-muted-foreground">No products</p>;

  const from = (page - 1) * perPage + 1;
  const to = Math.min(page * perPage, total);

  return (
    <p className="text-sm text-muted-foreground" aria-live="polite">
      Showing {from}–{to} of {total} product{total === 1 ? "" : "s"}
    </p>
  );
}
