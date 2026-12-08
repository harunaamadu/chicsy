import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { siteConfig } from "@/config/site-config";

import type { AppliedCoupon, CartItem, CartItemInput } from "../types";

type CartState = {
  items: CartItem[];
  coupon: AppliedCoupon | null;
};

type CartActions = {
  addItem: (item: CartItemInput) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  increment: (variantId: string) => void;
  decrement: (variantId: string) => void;
  setItems: (items: CartItem[]) => void; // e.g. after merging with the DB cart
  clear: () => void;
  applyCoupon: (coupon: AppliedCoupon) => void;
  removeCoupon: () => void;
};

export type CartStore = CartState & CartActions;

const MAX_QTY = siteConfig.commerce.maxQuantityPerItem;

const clampQty = (qty: number, stock: number) =>
  Math.max(1, Math.min(qty, MAX_QTY, stock));

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      coupon: null,

      addItem: ({ quantity = 1, ...item }) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.variantId === item.variantId,
          );

          if (existing) {
            return {
              items: state.items.map((i) =>
                i.variantId === item.variantId
                  ? { ...i, quantity: clampQty(i.quantity + quantity, i.stock) }
                  : i,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              { ...item, quantity: clampQty(quantity, item.stock) },
            ],
          };
        }),

      removeItem: (variantId) =>
        set((state) => ({
          items: state.items.filter((i) => i.variantId !== variantId),
        })),

      updateQuantity: (variantId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.variantId !== variantId)
              : state.items.map((i) =>
                  i.variantId === variantId
                    ? { ...i, quantity: clampQty(quantity, i.stock) }
                    : i,
                ),
        })),

      increment: (variantId) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.variantId === variantId
              ? { ...i, quantity: clampQty(i.quantity + 1, i.stock) }
              : i,
          ),
        })),

      decrement: (variantId) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.variantId === variantId
                ? { ...i, quantity: i.quantity - 1 }
                : i,
            )
            .filter((i) => i.quantity > 0),
        })),

      applyCoupon: (coupon) => set({ coupon }),
      removeCoupon: () => set({ coupon: null }),

      setItems: (items) => set({ items }),

      clear: () => set({ items: [], coupon: null }),
    }),
    {
      name: "chicsy-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true, // rehydrated in <StoreHydration />
      partialize: (state) => ({ items: state.items, coupon: state.coupon }),
    },
  ),
);

/* -------------------------------------------------------------------------- */
/*  Selectors (use these to avoid unnecessary re-renders)                     */
/* -------------------------------------------------------------------------- */

export const selectCartCount = (s: CartStore) =>
  s.items.reduce((total, i) => total + i.quantity, 0);

export const selectCartSubtotal = (s: CartStore) =>
  s.items.reduce((total, i) => total + i.price * i.quantity, 0);

export const selectCartItems = (s: CartStore) => s.items;

export const selectCartCoupon = (s: CartStore) => s.coupon;
