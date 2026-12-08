import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site-config";
import { getCategoryBySlug } from "@/features/categories/queries/get-category-by-slug";
import { ShopPageLayout } from "@/features/products/components/shop-page-layout";
import { ShopSkeleton } from "@/features/products/components/shop-skeleton";
import type { RawSearchParams } from "@/features/products/schemas/product-filters.schema";

type Props = {
  params: Promise<{ category: string }>;
  searchParams: Promise<RawSearchParams>;
};

export async function generateMetadata({
  params,
}: Pick<Props, "params">): Promise<Metadata> {
  const { category: slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Category not found" };

  return {
    title: category.name,
    description: `Shop ${category.name.toLowerCase()} at ${siteConfig.properName}.`,
    alternates: { canonical: `/shop/${category.slug}` },
  };
}

export default function CategoryPage({ params, searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <Container className="py-12">
          <ShopSkeleton />
        </Container>
      }
    >
      <CategoryContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function CategoryContent({ params, searchParams }: Props) {
  const { category: slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <ShopPageLayout
      title={category.name}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Shop", href: "/shop" },
        { label: category.name },
      ]}
      basePath={`/shop/${category.slug}`}
      category={category}
      searchParams={searchParams}
    />
  );
}
