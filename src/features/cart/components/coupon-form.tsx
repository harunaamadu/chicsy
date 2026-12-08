"use client";

import { Tag, X } from "lucide-react";
import { useState, useTransition, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { applyCouponAction } from "../actions/apply-coupon";
import {
  selectCartCoupon,
  selectCartItems,
  useCartStore,
} from "../store/cart-store";

export function CouponForm() {
  const items = useCartStore(selectCartItems);
  const coupon = useCartStore(selectCartCoupon);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);

  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (coupon) {
    return (
      <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm dark:border-emerald-900 dark:bg-emerald-950">
        <span className="inline-flex items-center gap-2">
          <Tag className="size-4 text-emerald-600" aria-hidden />
          <strong>{coupon.code}</strong> applied
        </span>
        <button
          type="button"
          onClick={removeCoupon}
          aria-label={`Remove code ${coupon.code}`}
          className="rounded p-1 hover:bg-emerald-100 dark:hover:bg-emerald-900"
        >
          <X className="size-4" />
        </button>
      </div>
    );
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setError(null);

    startTransition(async () => {
      const res = await applyCouponAction(
        code,
        items.map(({ variantId, quantity }) => ({ variantId, quantity })),
      );
      if (!res.success || !res.data) {
        setError(res.success ? "Something went wrong" : res.error);
        return;
      }
      applyCoupon(res.data.coupon);
      setCode("");
      toast.success(`Code ${res.data.coupon.code} applied`);
    });
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-2">
      <div className="flex gap-2">
        <Input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="Promo code"
          aria-label="Promo code"
          aria-invalid={!!error}
          autoComplete="off"
          className="h-10 uppercase"
        />
        <Button
          type="submit"
          variant="outline"
          disabled={pending || !code.trim()}
          className="h-10"
        >
          {pending ? "Checking…" : "Apply"}
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
