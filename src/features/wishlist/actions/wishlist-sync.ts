"use server";

import { z } from "zod";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { ActionResult } from "@/types/api";

const idsSchema = z.array(z.string().min(1).max(40)).max(200);

async function onlyActive(ids: string[]) {
  if (ids.length === 0) return [];
  const rows = await prisma.product.findMany({
    where: { id: { in: ids }, status: "ACTIVE" },
    select: { id: true },
  });
  const ok = new Set(rows.map((r) => r.id));
  return ids.filter((id) => ok.has(id));
}

async function replaceWishlist(userId: string, productIds: string[]) {
  await prisma.$transaction([
    prisma.wishlistItem.deleteMany({
      where: { userId, productId: { notIn: productIds } },
    }),
    prisma.wishlistItem.createMany({
      data: productIds.map((productId) => ({ userId, productId })),
      skipDuplicates: true,
    }),
  ]);
}

export async function syncWishlistAction(
  local: string[],
): Promise<ActionResult<{ productIds: string[] }>> {
  const userId = (await auth())?.user?.id;
  if (!userId) return { success: false, error: "Not signed in" };

  const parsed = idsSchema.safeParse(local);
  if (!parsed.success) return { success: false, error: "Invalid wishlist" };

  const saved = await prisma.wishlistItem.findMany({
    where: { userId },
    orderBy: { createdAt: "asc" },
    select: { productId: true },
  });

  const union = [
    ...new Set([...saved.map((s) => s.productId), ...parsed.data]),
  ];
  const productIds = await onlyActive(union);

  await replaceWishlist(userId, productIds);
  return { success: true, data: { productIds } };
}

export async function saveWishlistAction(ids: string[]): Promise<ActionResult> {
  const userId = (await auth())?.user?.id;
  if (!userId) return { success: false, error: "Not signed in" };

  const parsed = idsSchema.safeParse(ids);
  if (!parsed.success) return { success: false, error: "Invalid wishlist" };

  await replaceWishlist(userId, await onlyActive([...new Set(parsed.data)]));
  return { success: true };
}
