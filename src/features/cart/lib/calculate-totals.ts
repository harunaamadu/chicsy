import { siteConfig } from "@/config/site-config";

import type { AppliedCoupon, CartItem, CartTotals } from "../types";

const { freeShippingThreshold, standardShippingFee } = siteConfig.commerce;

export function computeDiscount(
  subtotal: number,
  coupon: AppliedCoupon | null,
) {
  if (!coupon || subtotal <= 0) return 0;
  if (coupon.minOrder && subtotal < coupon.minOrder) return 0;

  let discount =
    coupon.type === "PERCENT"
      ? Math.floor((subtotal * coupon.value) / 100)
      : coupon.value;
  if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);

  return Math.min(discount, subtotal);
}

export function calculateTotals(
  items: Pick<CartItem, "price" | "quantity">[],
  coupon: AppliedCoupon | null,
): CartTotals {
  const threshold = freeShippingThreshold * 100;
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = computeDiscount(subtotal, coupon);
  const discounted = subtotal - discount;

  const empty = items.length === 0;
  const shipping =
    empty || discounted >= threshold ? 0 : standardShippingFee * 100;

  return {
    subtotal,
    discount,
    shipping,
    total: discounted + shipping,
    amountToFreeShipping: empty
      ? threshold
      : Math.max(0, threshold - discounted),
    couponShortfall:
      coupon?.minOrder && subtotal < coupon.minOrder
        ? coupon.minOrder - subtotal
        : 0,
  };
}
