import type { Metadata } from "next";

import { ShopPageLayout } from "@/features/products/components/shop-page-layout";
import type { RawSearchParams } from "@/features/products/schemas/product-filters.schema";

export const metadata: Metadata = {
  title: "Deals",
  alternates: { canonical: "/deals" },
};

export default function DealsPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return (
    <ShopPageLayout
      title="Deals"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Deals" }]}
      basePath="/deals"
      preset="deals"
      searchParams={searchParams}
    />
  );
}
