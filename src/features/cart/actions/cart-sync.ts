"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { ActionResult } from "@/types/api";

import { buildCartLines } from "../lib/build-cart-lines";
import { persistCart } from "../lib/persist-cart";
import { cartInputSchema, type CartInput } from "../schemas/cart.schema";
import type { CartItem } from "../types";

/** On sign-in: merge the guest cart into the saved cart (the larger quantity wins). */
export async function syncCartAction(
  local: CartInput,
): Promise<ActionResult<{ items: CartItem[] }>> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { success: false, error: "Not signed in" };

  const parsed = cartInputSchema.safeParse(local);
  if (!parsed.success) return { success: false, error: "Invalid cart" };

  const saved = await prisma.cartItem.findMany({
    where: { cart: { userId } },
    select: { variantId: true, quantity: true },
  });

  const merged = new Map<string, number>();
  for (const item of [...saved, ...parsed.data]) {
    merged.set(
      item.variantId,
      Math.max(merged.get(item.variantId) ?? 0, item.quantity),
    );
  }

  const items = await buildCartLines(
    [...merged].map(([variantId, quantity]) => ({
      variantId,
      quantity: Math.min(quantity, 99),
    })),
  );

  await persistCart(userId, items);
  return { success: true, data: { items } };
}

/** After sign-in: every cart change is saved (debounced by the client). */
export async function saveCartAction(items: CartInput): Promise<ActionResult> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { success: false, error: "Not signed in" };

  const parsed = cartInputSchema.safeParse(items);
  if (!parsed.success) return { success: false, error: "Invalid cart" };

  const valid = await buildCartLines(parsed.data); // drops variants that no longer exist
  await persistCart(userId, valid);
  return { success: true };
}
