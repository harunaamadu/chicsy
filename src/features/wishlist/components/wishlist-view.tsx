"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/features/products/components/product-grid";
import { ProductGridSkeleton } from "@/features/products/components/shop-skeleton";
import type { ProductCardData } from "@/features/products/types";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";

import { getWishlistProductsAction } from "../actions/get-wishlist-products";
import { useWishlistStore } from "../store/wishlist-store";

export function WishlistView() {
  const hydrated = useStoreHydrated(useWishlistStore.persist);
  const ids = useWishlistStore((s) => s.productIds);
  const [products, setProducts] = useState<ProductCardData[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Fetch whenever the wishlist contains something we haven't loaded yet
  const loadedIds = new Set(products.map((p) => p.id));
  const missingKey = ids.filter((id) => !loadedIds.has(id)).join(",");

  useEffect(() => {
    if (!hydrated) return;
    if (!missingKey) {
      setLoaded(true);
      return;
    }
    let cancelled = false;
    getWishlistProductsAction([...ids].reverse()) // newest first
      .then((result) => {
        if (cancelled) return;
        setProducts(result);
        setLoaded(true);
      })
      .catch(() => !cancelled && setLoaded(true));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, missingKey]);

  if (!hydrated || (ids.length > 0 && !loaded)) return <ProductGridSkeleton />;

  // Un-hearting a card removes it from the page straight away
  const visible = products.filter((p) => ids.includes(p.id));

  if (visible.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-muted">
          <Heart className="size-7 text-muted-foreground" aria-hidden />
        </span>
        <div className="space-y-1">
          <p className="font-semibold text-xl">Your wishlist is empty</p>
          <p className="text-sm text-muted-foreground">
            Tap the heart on any product to save it here.
          </p>
        </div>
        <Button asChild className="px-6 font-semibold" size="lg">
          <Link href="/new-in">Browse new arrivals</Link>
        </Button>
      </div>
    );
  }

  return <ProductGrid products={visible} />;
}
