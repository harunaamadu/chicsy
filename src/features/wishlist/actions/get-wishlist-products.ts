"use server";

import { z } from "zod";

import {
  productCardSelect,
  toProductCardData,
} from "@/features/products/queries/product-card-select";
import type { ProductCardData } from "@/features/products/types";
import { prisma } from "@/lib/prisma";

const idsSchema = z.array(z.string().min(1).max(40)).max(200);

export async function getWishlistProductsAction(
  ids: string[],
): Promise<ProductCardData[]> {
  const parsed = idsSchema.safeParse(ids);
  if (!parsed.success || parsed.data.length === 0) return [];

  const rows = await prisma.product.findMany({
    where: { id: { in: parsed.data }, status: "ACTIVE" },
    select: productCardSelect,
  });

  const byId = new Map(rows.map((r) => [r.id, toProductCardData(r)]));
  return parsed.data
    .map((id) => byId.get(id))
    .filter((p): p is ProductCardData => !!p);
}
