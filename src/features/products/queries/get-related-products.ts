import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/prisma";

import type { ProductCardData } from "../types";
import { productCardSelect, toProductCardData } from "./product-card-select";

type Args = {
  productId: string;
  categoryId: string;
  gender: "men" | "women" | "unisex";
  limit?: number;
};

export async function getRelatedProducts({
  productId,
  categoryId,
  gender,
  limit = 8,
}: Args): Promise<ProductCardData[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const sameCategory = await prisma.product.findMany({
    where: { status: "ACTIVE", categoryId, id: { not: productId } },
    orderBy: { ratingAverage: "desc" },
    take: limit,
    select: productCardSelect,
  });

  let rows = sameCategory;

  // Top up from the same gender if the category is small
  if (rows.length < limit) {
    const more = await prisma.product.findMany({
      where: {
        status: "ACTIVE",
        gender: gender.toUpperCase() as "MEN" | "WOMEN" | "UNISEX",
        id: { notIn: [productId, ...rows.map((r) => r.id)] },
      },
      orderBy: { ratingAverage: "desc" },
      take: limit - rows.length,
      select: productCardSelect,
    });
    rows = [...rows, ...more];
  }

  return rows.map(toProductCardData);
}
