"use client";

import Link from "next/link";
import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";
import { formatPrice } from "@/lib/format";
import { useUIStore } from "@/stores/ui-store";

import { useCartRefresh } from "../hooks/use-cart-refresh";
import { calculateTotals } from "../lib/calculate-totals";
import {
  selectCartCoupon,
  selectCartCount,
  selectCartItems,
  useCartStore,
} from "../store/cart-store";
import { CartLines } from "./cart-lines";
import { EmptyCart } from "./empty-cart";
import { FreeShippingProgress } from "./free-shipping-progress";

/** Mount once in the storefront layout. The header's cart button opens it. */
export function CartDrawer() {
  const open = useUIStore((s) => s.cartOpen);
  const setOpen = useUIStore((s) => s.setCartOpen);
  const close = useUIStore((s) => s.closeCart);

  const hydrated = useStoreHydrated(useCartStore.persist);
  const items = useCartStore(selectCartItems);
  const count = useCartStore(selectCartCount);
  const coupon = useCartStore(selectCartCoupon);

  const totals = useMemo(() => calculateTotals(items, coupon), [items, coupon]);
  const blocked = items.some((i) => i.stock < 1);

  useCartRefresh(open); // re-check prices and stock every time the drawer opens

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b p-4 pr-12">
          <SheetTitle className="font-semibold text-xl">
            Your cart{hydrated && count > 0 ? ` (${count})` : ""}
          </SheetTitle>
          <SheetDescription className="sr-only">
            Review the items in your cart.
          </SheetDescription>
        </SheetHeader>

        {!hydrated ? (
          <div className="flex-1" aria-busy />
        ) : items.length === 0 ? (
          <div className="flex-1 overflow-y-auto">
            <EmptyCart onNavigate={close} />
          </div>
        ) : (
          <>
            <div className="border-b p-4">
              <FreeShippingProgress totals={totals} />
            </div>

            <ScrollArea className="min-h-0 flex-1">
              <div className="p-4">
                <CartLines items={items} compact onNavigate={close} />
              </div>
            </ScrollArea>

            <SheetFooter className="gap-3 border-t p-4">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="tabular-nums">
                    {formatPrice(totals.subtotal)}
                  </dd>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <dt>Discount</dt>
                    <dd className="tabular-nums">
                      −{formatPrice(totals.discount)}
                    </dd>
                  </div>
                )}
                <p className="pt-1 text-xs text-muted-foreground">
                  Shipping and promo codes are applied in your cart.
                </p>
              </dl>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  asChild
                  variant="outline"
                  className="h-11"
                  onClick={close}
                >
                  <Link href="/cart">View cart</Link>
                </Button>
                {blocked ? (
                  <Button disabled className="h-11">
                    Checkout
                  </Button>
                ) : (
                  <Button
                    asChild
                    className="h-11 bg-brand text-brand-foreground hover:bg-brand/90"
                    onClick={close}
                  >
                    <Link href="/checkout">Checkout</Link>
                  </Button>
                )}
              </div>
              {blocked && (
                <p
                  role="alert"
                  className="text-center text-xs text-destructive"
                >
                  Remove out-of-stock items to continue.
                </p>
              )}
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
