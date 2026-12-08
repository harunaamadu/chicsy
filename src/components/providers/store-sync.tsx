"use client";

import { useEffect } from "react";

import {
  saveCartAction,
  syncCartAction,
} from "@/features/cart/actions/cart-sync";
import { useCartStore } from "@/features/cart/store/cart-store";
import {
  saveWishlistAction,
  syncWishlistAction,
} from "@/features/wishlist/actions/wishlist-sync";
import { useWishlistStore } from "@/features/wishlist/store/wishlist-store";
import { whenHydrated } from "@/lib/store-hydration";

const OWNER_KEY = "chicsy-store-owner";

function debounce(fn: () => void, ms: number) {
  let timer: ReturnType<typeof setTimeout>;
  const run = () => {
    clearTimeout(timer);
    timer = setTimeout(fn, ms);
  };
  run.cancel = () => clearTimeout(timer);
  return run;
}

const readOwner = () => {
  try {
    return localStorage.getItem(OWNER_KEY);
  } catch {
    return null;
  }
};
const writeOwner = (id: string | null) => {
  try {
    if (id) localStorage.setItem(OWNER_KEY, id);
    else localStorage.removeItem(OWNER_KEY);
  } catch {}
};

export function StoreSync({ userId }: { userId: string | null }) {
  useEffect(() => {
    let cancelled = false;
    const cleanups: (() => void)[] = [];

    (async () => {
      await Promise.all([
        whenHydrated(useCartStore.persist),
        whenHydrated(useWishlistStore.persist),
      ]);
      if (cancelled) return;

      const cart = useCartStore.getState();
      const wishlist = useWishlistStore.getState();
      const owner = readOwner();

      // Signed out: wipe what the previous account left on this device
      if (!userId) {
        if (owner) {
          cart.clear();
          wishlist.clear();
          writeOwner(null);
        }
        return;
      }

      // A different account used this device: don't merge their data
      if (owner && owner !== userId) {
        cart.clear();
        wishlist.clear();
      }

      const [cartRes, wishRes] = await Promise.all([
        syncCartAction(
          useCartStore
            .getState()
            .items.map(({ variantId, quantity }) => ({ variantId, quantity })),
        ),
        syncWishlistAction(useWishlistStore.getState().productIds),
      ]);
      if (cancelled) return;

      if (cartRes.success && cartRes.data)
        useCartStore.getState().setItems(cartRes.data.items);
      if (wishRes.success && wishRes.data)
        useWishlistStore.getState().setAll(wishRes.data.productIds);
      writeOwner(userId);

      // From here on, every change is saved to the database (debounced)
      const saveCart = debounce(() => {
        void saveCartAction(
          useCartStore
            .getState()
            .items.map(({ variantId, quantity }) => ({ variantId, quantity })),
        );
      }, 800);
      const saveWishlist = debounce(() => {
        void saveWishlistAction(useWishlistStore.getState().productIds);
      }, 800);

      const unsubCart = useCartStore.subscribe((state, prev) => {
        if (state.items !== prev.items) saveCart();
      });
      const unsubWishlist = useWishlistStore.subscribe((state, prev) => {
        if (state.productIds !== prev.productIds) saveWishlist();
      });

      cleanups.push(
        unsubCart,
        unsubWishlist,
        saveCart.cancel,
        saveWishlist.cancel,
      );
    })();

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, [userId]);

  return null;
}
