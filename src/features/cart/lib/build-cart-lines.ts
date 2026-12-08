import "server-only";

import { siteConfig } from "@/config/site-config";
import { prisma } from "@/lib/prisma";

import type { CartInput } from "../schemas/cart.schema";
import type { CartItem } from "../types";

const MAX = siteConfig.commerce.maxQuantityPerItem;

/** Turns [{variantId, quantity}] into fresh trustworthy cart lines. Missing or inactive variants are dropped. */
export async function buildCartLines(input: CartInput): Promise<CartItem[]> {
  if (input.length === 0) return [];

  const rows = await prisma.productVariant.findMany({
    where: {
      id: { in: input.map((i) => i.variantId) },
      product: { status: "ACTIVE" },
    },
    select: {
      id: true,
      colorId: true,
      size: true,
      stock: true,
      priceOverride: true,
      color: { select: { name: true } },
      product: {
        select: {
          id: true,
          slug: true,
          name: true,
          price: true,
          comparePrice: true,
          images: {
            orderBy: { sortOrder: "asc" },
            select: { url: true, colorId: true },
          },
        },
      },
    },
  });

  const byId = new Map(rows.map((r) => [r.id, r]));
  const lines: CartItem[] = [];

  for (const { variantId, quantity } of input) {
    const v = byId.get(variantId);
    if (!v) continue;

    const { product } = v;
    const image =
      product.images.find((i) => i.colorId === v.colorId) ??
      product.images.find((i) => i.colorId === null) ??
      product.images[0];

    lines.push({
      variantId: v.id,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: image?.url ?? "",
      color: v.color.name,
      size: v.size,
      price: v.priceOverride ?? product.price,
      comparePrice: product.comparePrice,
      stock: v.stock,
      quantity: v.stock > 0 ? Math.min(quantity, v.stock, MAX) : quantity,
    });
  }

  return lines;
}
