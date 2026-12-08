import { siteConfig } from "@/config/site-config";

import type { CartItem } from "../types";

const MAX = siteConfig.commerce.maxQuantityPerItem;

export function mergeFresh(current: CartItem[], fresh: CartItem[]) {
  const byId = new Map(fresh.map((i) => [i.variantId, i]));
  let removed = 0;
  let priceChanged = 0;
  let clamped = 0;
  const items: CartItem[] = [];

  for (const item of current) {
    const f = byId.get(item.variantId);
    if (!f) {
      removed++;
      continue;
    }
    if (f.price !== item.price) priceChanged++;

    // Keep the shopper's quantity (they may have changed it while this loaded), within stock
    const limit = f.stock > 0 ? Math.min(f.stock, MAX) : item.quantity;
    const quantity = Math.min(item.quantity, limit);
    if (quantity !== item.quantity) clamped++;

    items.push({ ...f, quantity });
  }

  return { items, changed: removed + priceChanged + clamped > 0 };
}
