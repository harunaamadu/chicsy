import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { productSizes } from "@/config/site-config";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

import type { FilterOptions } from "../types";

const rank = (size: string) => {
  const i = (productSizes as readonly string[]).indexOf(size);
  return i === -1 ? 100 : i;
};

export async function getFilterOptions(
  category?: string,
): Promise<FilterOptions> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const product: Prisma.ProductWhereInput = {
    status: "ACTIVE",
    ...(category ? { category: { slug: category } } : {}),
  };

  const [colors, sizeRows, priceAgg] = await Promise.all([
    prisma.color.findMany({
      where: { variants: { some: { stock: { gt: 0 }, product } } },
      orderBy: { name: "asc" },
      select: { id: true, name: true, hex: true },
    }),
    prisma.productVariant.findMany({
      where: { stock: { gt: 0 }, product },
      distinct: ["size"],
      select: { size: true },
    }),
    prisma.product.aggregate({ where: product, _max: { price: true } }),
  ]);

  const sizes = sizeRows
    .map((r) => r.size)
    .sort(
      (a, b) =>
        rank(a) - rank(b) || a.localeCompare(b, undefined, { numeric: true }),
    );

  const maxPrice = Math.max(
    10,
    Math.ceil((priceAgg._max.price ?? 0) / 100 / 10) * 10,
  );

  return { colors, sizes, maxPrice };
}
