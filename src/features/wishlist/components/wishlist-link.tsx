"use client";

import Link from "next/link";
import { Heart } from "lucide-react";

import { CountBadge } from "@/components/shared/count-badge";
import { buttonVariants } from "@/components/ui/button";
import { selectWishlistCount, useWishlistStore } from "@/features/wishlist/store/wishlist-store";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

export function WishlistLink() {
  const mounted = useMounted();
  const count = useWishlistStore(selectWishlistCount);

  return (
    <Link
      href="/wishlist"
      aria-label="Wishlist"
      className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "relative hidden sm:inline-flex")}
    >
      <Heart className="size-4.5" />
      <CountBadge count={mounted ? count : 0} />
    </Link>
  );
}