"use client";

import { Maximize2, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useCartStore } from "@/features/cart/store/cart-store";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";
import { cn } from "@/lib/utils";

import { useQuickViewStore } from "../store/quick-view-store";
import type { ProductCardData } from "../types";
import { notifyAddedToCart } from "@/features/cart/lib/notify";

const iconButton =
  "grid size-8 place-items-center rounded-full bg-background/80 backdrop-blur transition hover:scale-105 hover:bg-background focus-visible:ring-2 focus-visible:ring-ring";

export function ProductCardActions({ product }: { product: ProductCardData }) {
  const router = useRouter();
  const openQuickView = useQuickViewStore((s) => s.open);
  const addItem = useCartStore((s) => s.addItem);

  const quick = product.quickAdd;
  const bagLabel = quick ? "Add to bag" : "Choose options";

  const onBag = () => {
    // Several colours or sizes: the shopper has to choose, so open the quick view
    if (!quick) return openQuickView(product.slug);

    if (quick.stock < 1) {
      toast.error("This item is out of stock");
      return;
    }

    addItem({
      variantId: quick.variantId,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.url ?? "",
      color: quick.color,
      size: quick.size,
      price: quick.price,
      comparePrice: product.comparePrice,
      stock: quick.stock,
    });
    notifyAddedToCart();
  };

  return (
    <div className="absolute right-2.5 top-2.5 z-10 flex flex-col gap-2">
      <WishlistButton productId={product.id} productName={product.name} />

      {/* Revealed on hover or keyboard focus; hidden on touch devices */}
      <div
        className={cn(
          "flex translate-x-2 flex-col gap-2 opacity-0 transition duration-300",
          "group-hover:translate-x-0 group-hover:opacity-100",
          "group-focus-within:translate-x-0 group-focus-within:opacity-100",
          "[@media(hover:none)]:hidden",
        )}
      >
        <button
          type="button"
          aria-label={`Quick view: ${product.name}`}
          onClick={() => openQuickView(product.slug)}
          className={iconButton}
        >
          <Maximize2 className="size-4" aria-hidden />
        </button>
        <button
          type="button"
          aria-label={`${bagLabel}: ${product.name}`}
          title={bagLabel}
          onClick={onBag}
          className={iconButton}
        >
          <ShoppingBag className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
