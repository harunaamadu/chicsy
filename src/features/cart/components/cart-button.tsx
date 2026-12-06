"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { CountBadge } from "@/components/shared/count-badge";
import { buttonVariants } from "@/components/ui/button";
import { selectCartCount, useCartStore } from "@/features/cart/store/cart-store";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

export function CartButton() {
  const mounted = useMounted();
  const count = useCartStore(selectCartCount);

  return (
    <Link
      href="/cart"
      aria-label="Cart"
      className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "relative")}
    >
      <ShoppingBag className="size-4.5" />
      <CountBadge count={mounted ? count : 0} />
    </Link>
  );
}