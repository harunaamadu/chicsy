import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { productSizes } from "@/config/site-config";
import { prisma } from "@/lib/prisma";

import type { GenderKey, ProductDetail } from "../types";

const sizeRank = (size: string) => {
  const i = (productSizes as readonly string[]).indexOf(size);
  return i === -1 ? 100 : i;
};

export async function getProductBySlug(
  slug: string,
): Promise<ProductDetail | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", `product:${slug}`);

  const p = await prisma.product.findFirst({
    where: { slug, status: "ACTIVE" },
    select: {
      id: true,
      slug: true,
      name: true,
      description: true,
      price: true,
      comparePrice: true,
      gender: true,
      brand: true,
      material: true,
      countryOfOrigin: true,
      tags: true,
      ratingAverage: true,
      ratingCount: true,
      categoryId: true,
      category: { select: { name: true, slug: true } },
      images: {
        orderBy: { sortOrder: "asc" },
        select: { id: true, url: true, alt: true, colorId: true },
      },
      variants: {
        select: {
          id: true,
          colorId: true,
          size: true,
          sku: true,
          stock: true,
          priceOverride: true,
          color: { select: { id: true, name: true, hex: true } },
        },
      },
    },
  });

  if (!p) return null;

  const colors = [
    ...new Map(p.variants.map((v) => [v.color.id, v.color])).values(),
  ];

  const variants = p.variants
    .map((v) => ({
      id: v.id,
      colorId: v.colorId,
      size: v.size,
      sku: v.sku,
      stock: v.stock,
      price: v.priceOverride ?? p.price,
    }))
    .sort(
      (a, b) =>
        sizeRank(a.size) - sizeRank(b.size) ||
        a.size.localeCompare(b.size, undefined, { numeric: true }),
    );

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    description: p.description,
    price: p.price,
    comparePrice: p.comparePrice,
    gender: p.gender.toLowerCase() as GenderKey,
    brand: p.brand,
    material: p.material,
    countryOfOrigin: p.countryOfOrigin,
    tags: p.tags,
    ratingAverage: p.ratingAverage,
    ratingCount: p.ratingCount,
    categoryId: p.categoryId,
    category: p.category,
    images: p.images.map((i) => ({ ...i, alt: i.alt ?? p.name })),
    colors,
    variants,
  };
}
