"use client";

import Link from "next/link";
import { useMemo } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";

import { useCartRefresh } from "../hooks/use-cart-refresh";
import { calculateTotals } from "../lib/calculate-totals";
import {
  selectCartCoupon,
  selectCartItems,
  useCartStore,
} from "../store/cart-store";
import { CartLines } from "./cart-lines";
import { CartSkeleton } from "./cart-skeleton";
import { CartSummary } from "./cart-summary";
import { EmptyCart } from "./empty-cart";
import { FreeShippingProgress } from "./free-shipping-progress";

export function CartView() {
  const hydrated = useStoreHydrated(useCartStore.persist);
  const items = useCartStore(selectCartItems);
  const coupon = useCartStore(selectCartCoupon);
  const setItems = useCartStore((s) => s.setItems);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const clear = useCartStore((s) => s.clear);

  const totals = useMemo(() => calculateTotals(items, coupon), [items, coupon]);
  const blocked = items.some((i) => i.stock < 1);

  useCartRefresh(hydrated);

  if (!hydrated) return <CartSkeleton />;
  if (items.length === 0) return <EmptyCart />;

  const onClear = () => {
    const savedItems = items;
    const savedCoupon = coupon;
    clear();
    toast("Cart cleared", {
      action: {
        label: "Undo",
        onClick: () => {
          setItems(savedItems);
          if (savedCoupon) applyCoupon(savedCoupon);
        },
      },
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
      <section aria-labelledby="cart-items-heading" className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 id="cart-items-heading" className="font-semibold text-xl">
            Items ({items.reduce((n, i) => n + i.quantity, 0)})
          </h2>
          <Button
            variant="link"
            onClick={onClear}
            className="h-auto p-0 text-xs text-muted-foreground"
          >
            Clear cart
          </Button>
        </div>

        <div className="rounded-2xl bg-muted/50 p-4">
          <FreeShippingProgress totals={totals} />
        </div>

        <CartLines items={items} />

        <Button asChild variant="link" className="h-auto p-0">
          <Link href="/shop">← Continue shopping</Link>
        </Button>
      </section>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <CartSummary totals={totals} coupon={coupon} blocked={blocked} />
      </div>
    </div>
  );
}
