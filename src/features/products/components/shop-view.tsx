import Link from "next/link";
import { Suspense } from "react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import { getFilterOptions } from "../queries/get-filter-options";
import { getProducts, type ShopPreset } from "../queries/get-products";
import {
  parseProductFilters,
  type ProductFilters,
  type RawSearchParams,
} from "../schemas/product-filters.schema";
import { ActiveFilters } from "./active-filters";
import { FilterPanel } from "./filter-panel";
import { FilterSheet } from "./filter-sheet";
import { ProductGrid } from "./product-grid";
import { ResultCount } from "./result-count";
import { ProductGridSkeleton } from "./shop-skeleton";
import { ShopPagination } from "./shop-pagination";
import { SortSelect } from "./sort-select";

type Props = {
  searchParams: Promise<RawSearchParams>;
  basePath: string;
  category?: { slug: string };
  preset?: ShopPreset;
};

export async function ShopView({
  searchParams,
  basePath,
  category,
  preset,
}: Props) {
  const raw = await searchParams;
  const filters = parseProductFilters(raw);
  const options = await getFilterOptions(category?.slug);
  const args = { filters, category: category?.slug, preset };
  const resultsKey = JSON.stringify(filters);

  return (
    <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)]">
      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <FilterPanel options={options} />
        </div>
      </aside>

      <div className="min-w-0 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Suspense
            key={resultsKey}
            fallback={<Skeleton className="h-5 w-44" />}
          >
            <ResultCount {...args} />
          </Suspense>
          <div className="flex items-center gap-2">
            <FilterSheet options={options} />
            <SortSelect />
          </div>
        </div>

        <ActiveFilters />

        <Suspense key={resultsKey} fallback={<ProductGridSkeleton />}>
          <ShopResults args={args} basePath={basePath} rawParams={raw} />
        </Suspense>
      </div>
    </div>
  );
}

async function ShopResults({
  args,
  basePath,
  rawParams,
}: {
  args: { filters: ProductFilters; category?: string; preset?: ShopPreset };
  basePath: string;
  rawParams: RawSearchParams;
}) {
  const { products, page, pageCount } = await getProducts(args);

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed p-10 text-center">
        <p className="font-bold text-xl">No products found</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Try removing a filter or searching for something else.
        </p>
        <Button asChild className="mt-5 px-6 font-semibold" size="lg">
          <Link href={basePath}>Clear filters</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <ProductGrid products={products} />
      <ShopPagination
        page={page}
        pageCount={pageCount}
        basePath={basePath}
        params={rawParams}
      />
    </>
  );
}
