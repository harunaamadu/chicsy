import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { siteConfig } from "@/config/site-config";
import type { Gender, Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

import type { ProductFilters } from "../schemas/product-filters.schema";
import { productCardSelect, toProductCardData } from "./product-card-select";

export type ShopPreset = "new" | "deals";
type Args = { filters: ProductFilters; category?: string; preset?: ShopPreset };

const PER_PAGE = siteConfig.commerce.productsPerPage;

const orderBy: Record<
  ProductFilters["sort"],
  Prisma.ProductOrderByWithRelationInput[]
> = {
  newest: [{ createdAt: "desc" }, { id: "asc" }],
  "price-asc": [{ price: "asc" }, { id: "asc" }],
  "price-desc": [{ price: "desc" }, { id: "asc" }],
  rating: [{ ratingAverage: "desc" }, { ratingCount: "desc" }, { id: "asc" }],
};

function buildWhere({
  filters,
  category,
  preset,
}: Args): Prisma.ProductWhereInput {
  const { q, gender, color, size, tag, minPrice, maxPrice } = filters;
  const where: Prisma.ProductWhereInput = { status: "ACTIVE" };

  if (category) where.category = { slug: category };
  if (preset === "new") where.isNew = true;
  if (preset === "deals") where.comparePrice = { not: null };

  // Men / Women also include unisex pieces
  if (gender) {
    where.gender = {
      in:
        gender === "unisex"
          ? ["UNISEX"]
          : [gender.toUpperCase() as Gender, "UNISEX"],
    };
  }

  if (tag) where.tags = { has: tag };

  if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {
      ...(minPrice !== undefined ? { gte: minPrice * 100 } : {}),
      ...(maxPrice !== undefined ? { lte: maxPrice * 100 } : {}),
    };
  }

  // Colour and size must match the same in-stock variant
  if (color.length > 0 || size.length > 0) {
    where.variants = {
      some: {
        stock: { gt: 0 },
        ...(color.length > 0 ? { color: { name: { in: color } } } : {}),
        ...(size.length > 0 ? { size: { in: size } } : {}),
      },
    };
  }

  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { tags: { has: q } },
    ];
  }

  return where;
}

export async function getProducts(args: Args) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const where = buildWhere(args);
  const total = await prisma.product.count({ where });
  const pageCount = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(args.filters.page, pageCount);

  const rows = await prisma.product.findMany({
    where,
    orderBy: orderBy[args.filters.sort],
    skip: (page - 1) * PER_PAGE,
    take: PER_PAGE,
    select: productCardSelect,
  });

  return {
    products: rows.map(toProductCardData),
    total,
    page,
    pageCount,
    perPage: PER_PAGE,
  };
}
