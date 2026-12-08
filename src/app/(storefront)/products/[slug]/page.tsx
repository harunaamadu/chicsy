import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { siteConfig } from "@/config/site-config";
import { AdditionalInfoTable } from "@/features/products/components/additional-info-table";
import { ProductHero } from "@/features/products/components/product-hero";
import { ProductJsonLd } from "@/features/products/components/product-json-ld";
import { ProductPageSkeleton } from "@/features/products/components/product-page-skeleton";
import { ProductTabs } from "@/features/products/components/product-tabs";
import { RelatedProducts } from "@/features/products/components/related-products";
import { getProductBySlug } from "@/features/products/queries/get-product-by-slug";
import { ReviewsSection } from "@/features/reviews/components/reviews-section";

import { getTopProductSlugs } from "@/features/products/queries/get-top-product-slugs";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getTopProductSlugs(20);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.description.slice(0, 155),
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 155),
      images: product.images[0] ? [product.images[0].url] : undefined,
    },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductPageSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const url = `${siteConfig.url}/products/${product.slug}`;

  return (
    <>
      <PageHeader
        title="Product Details"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: product.category.name, href: `/shop/${product.category.slug}` },
          { label: "Product Details" },
        ]}
      />

      <Container className="space-y-16 py-10 sm:py-14 lg:space-y-20">
        <ProductHero product={product} url={url} />

        <ProductTabs
          reviewCount={product.ratingCount}
          description={
            <div className="mx-auto max-w-3xl whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">
              {product.description}
            </div>
          }
          additionalInfo={<AdditionalInfoTable product={product} />}
          reviews={
            <Suspense fallback={<Skeleton className="h-64 w-full rounded-xl" />}>
              <ReviewsSection
                productId={product.id}
                average={product.ratingAverage}
                count={product.ratingCount}
              />
            </Suspense>
          }
        />

        <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
          <RelatedProducts product={product} />
        </Suspense>
      </Container>

      <ProductJsonLd product={product} url={url} />
    </>
  );
}