import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type WishlistState = {
  productIds: string[];
};

type WishlistActions = {
  toggle: (productId: string) => boolean; // returns true if now wishlisted
  add: (productId: string) => void;
  remove: (productId: string) => void;
  has: (productId: string) => boolean;
  setAll: (productIds: string[]) => void; // e.g. after loading from the DB
  clear: () => void;
};

export type WishlistStore = WishlistState & WishlistActions;

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      productIds: [],

      toggle: (productId) => {
        const isIn = get().productIds.includes(productId);
        set((state) => ({
          productIds: isIn
            ? state.productIds.filter((id) => id !== productId)
            : [...state.productIds, productId],
        }));
        return !isIn;
      },

      add: (productId) =>
        set((state) =>
          state.productIds.includes(productId)
            ? state
            : { productIds: [...state.productIds, productId] },
        ),

      remove: (productId) =>
        set((state) => ({
          productIds: state.productIds.filter((id) => id !== productId),
        })),

      has: (productId) => get().productIds.includes(productId),

      setAll: (productIds) => set({ productIds: [...new Set(productIds)] }),

      clear: () => set({ productIds: [] }),
    }),
    {
      name: "chicsy-wishlist",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ productIds: state.productIds }),
    },
  ),
);

export const selectWishlistCount = (s: WishlistStore) => s.productIds.length;
export const selectIsWishlisted = (productId: string) => (s: WishlistStore) =>
  s.productIds.includes(productId);
