"use server";

import type { ActionResult } from "@/types/api";

import { buildCartLines } from "../lib/build-cart-lines";
import { cartInputSchema, type CartInput } from "../schemas/cart.schema";
import type { CartItem } from "../types";

export async function refreshCartAction(
  input: CartInput,
): Promise<ActionResult<{ items: CartItem[] }>> {
  const parsed = cartInputSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: "Invalid cart" };

  return { success: true, data: { items: await buildCartLines(parsed.data) } };
}
