"use server";

import { z } from "zod";

import { getProductBySlug } from "../queries/get-product-by-slug";

const slugSchema = z.string().trim().min(1).max(200);

export async function getQuickViewProductAction(slug: string) {
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) return null;
  return getProductBySlug(parsed.data); // already cached
}
