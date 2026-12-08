import type { Prisma } from "@/generated/prisma/client";

import type { GenderKey, ProductCardData } from "../types";

export const productCardSelect = {
  id: true,
  slug: true,
  name: true,
  price: true,
  comparePrice: true,
  gender: true,
  ratingAverage: true,
  ratingCount: true,
  category: { select: { name: true } },
  images: {
    orderBy: { sortOrder: "asc" },
    take: 2,
    select: { url: true, alt: true },
  },
  variants: {
    select: {
      id: true,
      size: true,
      stock: true,
      priceOverride: true,
      color: { select: { id: true, name: true, hex: true } },
    },
  },
} satisfies Prisma.ProductSelect;

type Row = Prisma.ProductGetPayload<{ select: typeof productCardSelect }>;

export function toProductCardData(row: Row): ProductCardData {
  const only = row.variants.length === 1 ? row.variants[0] : null;

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    price: row.price,
    comparePrice: row.comparePrice,
    gender: row.gender.toLowerCase() as GenderKey,
    ratingAverage: row.ratingAverage,
    ratingCount: row.ratingCount,
    categoryName: row.category.name,
    images: row.images.map((i) => ({ url: i.url, alt: i.alt ?? row.name })),
    colors: [
      ...new Map(row.variants.map((v) => [v.color.id, v.color])).values(),
    ],
    quickAdd: only
      ? {
          variantId: only.id,
          color: only.color.name,
          size: only.size,
          stock: only.stock,
          price: only.priceOverride ?? row.price,
        }
      : null,
  };
}
