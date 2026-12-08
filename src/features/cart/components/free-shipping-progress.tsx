import { siteConfig } from "@/config/site-config";
import { formatPrice } from "@/lib/format";

import type { CartTotals } from "../types";

export function FreeShippingProgress({ totals }: { totals: CartTotals }) {
  const threshold = siteConfig.commerce.freeShippingThreshold * 100;
  const unlocked = totals.amountToFreeShipping === 0;
  const percent = Math.min(
    100,
    ((threshold - totals.amountToFreeShipping) / threshold) * 100,
  );

  return (
    <div className="space-y-2">
      <p className="text-sm">
        {unlocked ? (
          <span className="font-medium">You've unlocked free shipping.</span>
        ) : (
          <>
            Add <strong>{formatPrice(totals.amountToFreeShipping)}</strong> more
            for free shipping
          </>
        )}
      </p>
      <div
        role="progressbar"
        aria-label="Progress to free shipping"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        className="h-1.5 overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-gold transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
