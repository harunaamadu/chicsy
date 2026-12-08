"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Price } from "@/components/shared/price";
import { QuantityStepper } from "@/components/shared/quantity-stepper";
import { RatingStars } from "@/components/shared/rating-stars";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

import { getQuickViewProductAction } from "../actions/get-quick-view-product";
import { useVariantSelection } from "../hooks/use-variant-selection";
import { useQuickViewStore } from "../store/quick-view-store";
import type { ProductDetail } from "../types";
import { VariantPicker } from "./variant-picker";
import { notifyAddedToCart } from "@/features/cart/lib/notify";

/** Mount once in the storefront layout. Cards only call `useQuickViewStore().open(slug)`. */
export function QuickViewDialog() {
  const slug = useQuickViewStore((s) => s.slug);
  const close = useQuickViewStore((s) => s.close);

  // slug -> product (null = failed or not found). Also acts as a per-session cache.
  const [results, setResults] = useState<Record<string, ProductDetail | null>>(
    {},
  );

  useEffect(() => {
    if (!slug || slug in results) return;
    getQuickViewProductAction(slug)
      .then((product) => setResults((r) => ({ ...r, [slug]: product })))
      .catch(() => setResults((r) => ({ ...r, [slug]: null })));
  }, [slug, results]);

  const product = slug ? results[slug] : undefined; // undefined = still loading

  return (
    <Dialog open={!!slug} onOpenChange={(open) => !open && close()}>
      <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto p-0 sm:max-w-3xl">
        <DialogTitle className="sr-only">
          {product?.name ?? "Quick view"}
        </DialogTitle>
        <DialogDescription className="sr-only">
          Choose a colour and size, then add the product to your cart.
        </DialogDescription>

        {product === undefined && <QuickViewSkeleton />}

        {product === null && (
          <div className="space-y-4 p-10 text-center">
            <p className="font-bold text-xl">We couldn't load this product</p>
            <Button asChild variant="outline" onClick={close} className="px-6 font-semibold" size="lg">
              <Link href={`/products/${slug}`}>Open product page</Link>
            </Button>
          </div>
        )}

        {product && (
          <QuickViewContent
            key={product.id}
            product={product}
            onClose={close}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function QuickViewContent({
  product,
  onClose,
}: {
  product: ProductDetail;
  onClose: () => void;
}) {
  const router = useRouter();
  const selection = useVariantSelection(product);
  const {
    images,
    quantity,
    setQuantity,
    inStock,
    maxQuantity,
    displayPrice,
    addToCart,
  } = selection;
  const image = images[0];

  const onAdd = () => {
    if (!addToCart()) return;
    onClose();
    toast.success("Added to cart", {
      action: { label: "View cart", onClick: () => router.push("/cart") },
    });

    if (!addToCart()) return;
    onClose();
    notifyAddedToCart();
  };

  return (
    <div className="grid md:grid-cols-2">
      <div className="relative aspect-4/5 bg-[#f1efea] md:aspect-auto md:min-h-130 dark:bg-muted">
        {image && (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 384px, 100vw"
            className="object-cover"
          />
        )}
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="space-y-1.5">
          <p className="text-xs text-muted-foreground">
            {product.category.name}
          </p>
          <p className="font-semibold text-2xl tracking-tight">
            {product.name}
          </p>
          <div className="flex items-center gap-2 text-sm">
            <RatingStars rating={product.ratingAverage} />
            <span className="text-muted-foreground">
              ({product.ratingCount})
            </span>
          </div>
        </div>

        <Price
          price={displayPrice}
          comparePrice={product.comparePrice}
          className="text-xl"
        />

        <p className="line-clamp-3 text-sm text-muted-foreground">
          {product.description}
        </p>

        <VariantPicker product={product} selection={selection} />

        <div className="flex items-center gap-3 border-t pt-4">
          <QuantityStepper
            value={quantity}
            onChange={setQuantity}
            max={maxQuantity}
            disabled={!inStock}
          />
          <Button
            type="button"
            onClick={onAdd}
            disabled={!inStock}
            className="h-11 flex-1"
          >
            Add To Cart
          </Button>
        </div>

        <Link
          href={`/products/${product.slug}`}
          onClick={onClose}
          className="inline-block text-sm font-medium underline underline-offset-4"
        >
          View full details
        </Link>
      </div>
    </div>
  );
}

function QuickViewSkeleton() {
  return (
    <div className="grid md:grid-cols-2" aria-hidden>
      <Skeleton className="aspect-4/5 rounded-none md:aspect-auto md:min-h-130" />
      <div className="space-y-4 p-6">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-6 w-28" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-11 w-full" />
      </div>
    </div>
  );
}
