import { Suspense } from "react";

import { Container } from "@/components/layout/container";
import { PageHeader, type Crumb } from "@/components/layout/page-header";

import type { ShopPreset } from "../queries/get-products";
import type { RawSearchParams } from "../schemas/product-filters.schema";
import { ShopSkeleton } from "./shop-skeleton";
import { ShopView } from "./shop-view";

type Props = {
  title: string;
  breadcrumbs: Crumb[];
  basePath: string;
  searchParams: Promise<RawSearchParams>;
  category?: { slug: string };
  preset?: ShopPreset;
};

export function ShopPageLayout({ title, breadcrumbs, ...view }: Props) {
  return (
    <>
      <PageHeader title={title} breadcrumbs={breadcrumbs} />
      <Container className="py-8 sm:py-12">
        <Suspense fallback={<ShopSkeleton />}>
          <ShopView {...view} />
        </Suspense>
      </Container>
    </>
  );
}
