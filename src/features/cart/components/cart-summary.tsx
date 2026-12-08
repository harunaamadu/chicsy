import { Lock } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

import type { AppliedCoupon, CartTotals } from "../types";
import { CouponForm } from "./coupon-form";

type Props = {
  totals: CartTotals;
  coupon: AppliedCoupon | null;
  blocked: boolean;
};

export function CartSummary({ totals, coupon, blocked }: Props) {
  return (
    <section
      aria-labelledby="summary-heading"
      className="space-y-5 rounded-2xl border bg-background p-5 sm:p-6"
    >
      <h2 id="summary-heading" className="font-semibold text-xl">
        Order summary
      </h2>

      <CouponForm />
      {coupon && totals.couponShortfall > 0 && (
        <p className="text-xs text-amber-600">
          Add {formatPrice(totals.couponShortfall)} more to use {coupon.code}.
        </p>
      )}

      <dl className="space-y-3 border-t pt-5 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd>
        </div>

        {totals.discount > 0 && coupon && (
          <div className="flex justify-between text-emerald-600">
            <dt>Discount ({coupon.code})</dt>
            <dd className="tabular-nums">−{formatPrice(totals.discount)}</dd>
          </div>
        )}

        <div className="flex justify-between">
          <dt className="text-muted-foreground">Shipping</dt>
          <dd className="tabular-nums">
            {totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}
          </dd>
        </div>

        <div className="flex justify-between border-t pt-3 text-base font-semibold">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatPrice(totals.total)}</dd>
        </div>
      </dl>

      {blocked ? (
        <>
          <Button disabled className="h-12 w-full">
            Proceed to checkout
          </Button>
          <p role="alert" className="text-center text-xs text-destructive">
            Remove out-of-stock items to continue.
          </p>
        </>
      ) : (
        <Button
          asChild
          className="h-12 w-full bg-brand text-brand-foreground hover:bg-brand/90"
        >
          <Link href="/checkout">Proceed to checkout</Link>
        </Button>
      )}

      <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="size-3.5" aria-hidden /> Secure checkout
      </p>
    </section>
  );
}
