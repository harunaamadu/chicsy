import type { Metadata } from "next";

import { ShopPageLayout } from "@/features/products/components/shop-page-layout";
import type { RawSearchParams } from "@/features/products/schemas/product-filters.schema";

export const metadata: Metadata = {
  title: "New In",
  alternates: { canonical: "/new-in" },
};

export default function NewInPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return (
    <ShopPageLayout
      title="New In"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "New In" }]}
      basePath="/new-in"
      preset="new"
      searchParams={searchParams}
    />
  );
}
