import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/prisma";

import type { GenderKey, ProductCardData } from "../types";
import { productCardSelect, toProductCardData } from "./product-card-select";

const PER_GENDER = 10;

export async function getNewArrivals(): Promise<
  Record<GenderKey, ProductCardData[]>
> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", "new-arrivals");

  const rows = await prisma.product.findMany({
    where: { status: "ACTIVE", isNew: true },
    orderBy: { createdAt: "desc" },
    take: PER_GENDER * 6,
    select: productCardSelect,
  });

  const grouped: Record<GenderKey, ProductCardData[]> = {
    men: [],
    women: [],
    unisex: [],
  };

  for (const row of rows) {
    const card = toProductCardData(row);
    if (grouped[card.gender].length < PER_GENDER)
      grouped[card.gender].push(card);
  }

  return grouped;
}
