"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";

import { whenHydrated } from "@/lib/store-hydration";

import { refreshCartAction } from "../actions/refresh-cart";
import { mergeFresh } from "../lib/merge-fresh";
import { useCartStore } from "../store/cart-store";

const COOLDOWN_MS = 30_000;

/** Re-checks prices and stock against the database when `enabled` turns true. */
export function useCartRefresh(enabled: boolean) {
  const lastRun = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    whenHydrated(useCartStore.persist).then(async () => {
      const { items } = useCartStore.getState();
      if (cancelled || items.length === 0) return;
      if (Date.now() - lastRun.current < COOLDOWN_MS) return;
      lastRun.current = Date.now();

      const res = await refreshCartAction(
        items.map(({ variantId, quantity }) => ({ variantId, quantity })),
      );
      if (cancelled || !res.success || !res.data) return;

      const { items: merged, changed } = mergeFresh(
        useCartStore.getState().items,
        res.data.items,
      );
      useCartStore.getState().setItems(merged);
      if (changed)
        toast.info(
          "Some items in your cart were updated (price or availability).",
        );
    });

    return () => {
      cancelled = true;
    };
  }, [enabled]);
}
