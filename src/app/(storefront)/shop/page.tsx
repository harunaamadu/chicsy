import type { Metadata } from "next";

import { siteConfig } from "@/config/site-config";
import { ShopPageLayout } from "@/features/products/components/shop-page-layout";
import type { RawSearchParams } from "@/features/products/schemas/product-filters.schema";

export const metadata: Metadata = {
  title: "Shop",
  description: `Browse everyday fashion for men and women at ${siteConfig.properName}.`,
  alternates: { canonical: "/shop" }, // filteerd URLs count as the same page for SEO
};

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return (
    <ShopPageLayout
      title="Shop"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
      basePath="/shop"
      searchParams={searchParams}
    />
  );
}
