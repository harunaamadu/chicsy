import { siteConfig } from "@/config/site-config";

import type { ProductDetail } from "../types";

export function ProductJsonLd({
  product,
  url,
}: {
  product: ProductDetail;
  url: string;
}) {
  const inStock = product.variants.some((v) => v.stock > 0);

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((i) => i.url),
    sku: product.variants[0]?.sku,
    brand: product.brand
      ? { "@type": "Brand", name: product.brand }
      : undefined,
    ...(product.ratingCount > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.ratingAverage.toFixed(1),
        reviewCount: product.ratingCount,
      },
    }),
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: siteConfig.commerce.currency,
      price: (product.price / 100).toFixed(2),
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
