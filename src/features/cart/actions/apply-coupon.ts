"use server";

import { auth } from "@/auth";
import { formatPrice } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import type { ActionResult } from "@/types/api";

import { buildCartLines } from "../lib/build-cart-lines";
import {
  cartInputSchema,
  couponCodeSchema,
  type CartInput,
} from "../schemas/cart.schema";
import type { AppliedCoupon } from "../types";

const fail = (error: string): ActionResult<{ coupon: AppliedCoupon }> => ({
  success: false,
  error,
});

export async function applyCouponAction(
  code: string,
  items: CartInput,
): Promise<ActionResult<{ coupon: AppliedCoupon }>> {
  const parsedCode = couponCodeSchema.safeParse(code);
  if (!parsedCode.success) return fail("Enter a valid code");

  const parsedItems = cartInputSchema.safeParse(items);
  if (!parsedItems.success || parsedItems.data.length === 0)
    return fail("Your cart is empty");

  const coupon = await prisma.coupon.findUnique({
    where: { code: parsedCode.data },
  });
  const now = new Date();

  // One generic message, so codes can't be guessed by their error text
  if (
    !coupon ||
    !coupon.isActive ||
    (coupon.startsAt && coupon.startsAt > now) ||
    (coupon.expiresAt && coupon.expiresAt < now) ||
    (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit)
  ) {
    return fail("This code isn't valid or has expired");
  }

  if (coupon.firstOrderOnly) {
    const session = await auth();
    if (!session?.user?.id) return fail("Sign in to use this code");

    const previousOrders = await prisma.order.count({
      where: { userId: session.user.id, paymentStatus: "PAID" },
    });
    if (previousOrders > 0) return fail("This code is for first orders only");
  }

  const lines = await buildCartLines(parsedItems.data);
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

  if (coupon.minOrder && subtotal < coupon.minOrder) {
    return fail(
      `Spend ${formatPrice(coupon.minOrder)} or more to use this code`,
    );
  }

  return {
    success: true,
    data: {
      coupon: {
        code: coupon.code,
        type: coupon.type,
        value: coupon.value,
        minOrder: coupon.minOrder,
        maxDiscount: coupon.maxDiscount,
      },
    },
  };
}
