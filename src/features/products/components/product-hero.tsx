"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Price } from "@/components/shared/price";
import { QuantityStepper } from "@/components/shared/quantity-stepper";
import { RatingStars } from "@/components/shared/rating-stars";
import { SocialShare } from "@/components/shared/social-share";
import { Button } from "@/components/ui/button";
import { WishlistButton } from "@/features/wishlist/components/wishlist-button";

import { useVariantSelection } from "../hooks/use-variant-selection";
import type { ProductDetail } from "../types";
import { ProductGallery } from "./product-gallery";
import { VariantPicker } from "./variant-picker";

type Props = { product: ProductDetail; url: string };

import { notifyAddedToCart } from "@/features/cart/lib/notify";

export function ProductHero({ product, url }: Props) {
  const router = useRouter();
  const selection = useVariantSelection(product);
  const {
    colorId,
    images,
    quantity,
    setQuantity,
    inStock,
    maxQuantity,
    displayPrice,
    variant,
    addToCart,
    buyNow,
  } = selection;

  const onAddToCart = () => {
    // if (addToCart()) {
    //   toast.success("Added to cart", {
    //     action: { label: "View cart", onClick: () => router.push("/cart") },
    //   });
    // }
    if (addToCart()) notifyAddedToCart();
  };

  const onBuyNow = () => {
    if (buyNow()) router.push("/checkout");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      <ProductGallery key={colorId ?? "all"} images={images} />

      <div className="space-y-5">
        <div className="space-y-2">
          <Link
            href={`/shop/${product.category.slug}`}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            {product.category.name}
          </Link>
          <h2 className="font-semibold text-2xl tracking-tight sm:text-3xl">
            {product.name}
          </h2>

          <div className="flex items-center gap-2 text-sm">
            <RatingStars rating={product.ratingAverage} />
            <span className="font-medium">
              {product.ratingAverage.toFixed(1)}
            </span>
            <span className="text-muted-foreground">
              ({product.ratingCount} Review
              {product.ratingCount === 1 ? "" : "s"})
            </span>
          </div>
        </div>

        <Price
          price={displayPrice}
          comparePrice={product.comparePrice}
          className="text-2xl"
        />

        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <VariantPicker product={product} selection={selection} />

        <div className="flex flex-wrap items-center gap-3 border-t pt-5">
          <QuantityStepper
            value={quantity}
            onChange={setQuantity}
            max={maxQuantity}
            disabled={!inStock}
          />

          <Button
            type="button"
            onClick={onAddToCart}
            disabled={!inStock}
            className="h-11 flex-1 px-6 font-semibold sm:flex-none"
          >
            Add To Cart
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onBuyNow}
            disabled={!inStock}
            className="h-11 flex-1 px-6 font-semibold sm:flex-none"
          >
            Buy Now
          </Button>

          <WishlistButton
            productId={product.id}
            productName={product.name}
            className="size-11 rounded-md border bg-background"
          />
        </div>

        <dl className="space-y-2 border-t pt-5 text-sm">
          <div className="flex gap-2">
            <dt className="font-semibold">SKU :</dt>
            <dd className="text-muted-foreground">
              {variant?.sku ?? "Select a size"}
            </dd>
          </div>
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-semibold">Tags :</dt>
              <dd className="text-muted-foreground">
                {product.tags.map((tag, i) => (
                  <span key={tag}>
                    <Link
                      href={`/shop?tag=${encodeURIComponent(tag)}`}
                      className="hover:text-foreground hover:underline"
                    >
                      {tag}
                    </Link>
                    {i < product.tags.length - 1 && ", "}
                  </span>
                ))}
              </dd>
            </div>
          )}
          <div className="flex items-center gap-3">
            <dt className="font-semibold">Share :</dt>
            <dd>
              <SocialShare url={url} title={product.name} />
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
