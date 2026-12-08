"use client";

import { Heart, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

import { Price } from "@/components/shared/price";
import { QuantityStepper } from "@/components/shared/quantity-stepper";
import { siteConfig } from "@/config/site-config";
import { useWishlistStore } from "@/features/wishlist/store/wishlist-store";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

import { useCartStore } from "../store/cart-store";
import type { CartItem } from "../types";

type Props = { item: CartItem; compact?: boolean; onNavigate?: () => void };

export function CartLine({ item, compact = false, onNavigate }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const addToWishlist = useWishlistStore((s) => s.add);

  const soldOut = item.stock < 1;
  const maxQuantity = Math.max(
    1,
    Math.min(item.stock || 1, siteConfig.commerce.maxQuantityPerItem),
  );
  const href = `/products/${item.slug}`;

  const onRemove = () => {
    removeItem(item.variantId);
    toast("Removed from cart", {
      action: { label: "Undo", onClick: () => addItem(item) },
    });
  };

  const onSaveForLater = () => {
    addToWishlist(item.productId);
    removeItem(item.variantId);
    toast.success("Saved to your wishlist");
  };

  return (
    <div className="flex gap-3 sm:gap-4">
      <Link
        href={href}
        onClick={onNavigate}
        draggable={false}
        className={cn(
          "relative shrink-0 overflow-hidden rounded-lg bg-[#f1efea] dark:bg-muted",
          compact ? "aspect-4/5 w-20" : "aspect-4/5 w-24 sm:w-28",
        )}
      >
        {item.image && (
          <Image
            src={item.image}
            alt=""
            fill
            sizes={compact ? "80px" : "112px"}
            className={cn("object-cover", soldOut && "opacity-50 grayscale")}
          />
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={href}
              onClick={onNavigate}
              className="line-clamp-2 text-sm font-medium hover:underline"
            >
              {item.name}
            </Link>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {item.color} · Size {item.size}
            </p>
            {!compact && (
              <Price
                price={item.price}
                comparePrice={item.comparePrice}
                className="mt-1"
              />
            )}
          </div>

          <p className="shrink-0 text-sm font-semibold tabular-nums">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>

        {soldOut && (
          <p className="mt-1 text-xs font-medium text-destructive">
            Out of stock. Remove it to continue.
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <QuantityStepper
            size="sm"
            value={item.quantity}
            max={maxQuantity}
            disabled={soldOut}
            onChange={(q) => updateQuantity(item.variantId, q)}
          />

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <button
              type="button"
              onClick={onSaveForLater}
              className="inline-flex items-center gap-1 hover:text-foreground"
            >
              <Heart className="size-3.5" aria-hidden />
              <span className={compact ? "sr-only" : undefined}>
                Save for later
              </span>
            </button>
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${item.name}`}
              className="inline-flex items-center gap-1 hover:text-destructive"
            >
              <Trash2 className="size-3.5" aria-hidden />
              <span className={compact ? "sr-only" : undefined}>Remove</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}