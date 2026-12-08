"use client";

import { ShoppingBag } from "lucide-react";

import { CountBadge } from "@/components/shared/count-badge";
import { Button } from "@/components/ui/button";
import {
  selectCartCount,
  useCartStore,
} from "@/features/cart/store/cart-store";
import { useMounted } from "@/hooks/use-mounted";
import { useUIStore } from "@/stores/ui-store";

export function CartButton() {
  const mounted = useMounted();
  const count = useCartStore(selectCartCount);
  const openCart = useUIStore((s) => s.openCart);

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={`Open cart${mounted && count > 0 ? `, ${count} items` : ""}`}
      aria-haspopup="dialog"
      onClick={openCart}
      className="relative"
    >
      <ShoppingBag className="size-4.5" />
      <CountBadge count={mounted ? count : 0} />
    </Button>
  );
}
