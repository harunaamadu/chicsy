import Image from "next/image";
import Link from "next/link";

import { ColorDots } from "@/components/shared/color-dots";
import { DiscountBadge } from "@/components/shared/discount-badge";
import { Price } from "@/components/shared/price";
import { getDiscountPercent } from "@/lib/format";
import { ProductCardActions } from "./product-card-actions";
import { cn } from "@/lib/utils";

import type { ProductCardData } from "../types";
import { Star } from "lucide-react";

type ProductCardProps = {
  product: ProductCardData;
  priority?: boolean;
  sizes?: string;
  className?: string;
  showMeta?: boolean;
};

export function ProductCard({
  product,
  priority = false,
  sizes = "(min-width: 1024px) 20vw, (min-width: 768px) 25vw, (min-width: 640px) 33vw, 46vw",
  className,
  showMeta = false,
}: ProductCardProps) {
  const discount = getDiscountPercent(product.price, product.comparePrice);
  const [first, second] = product.images;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl bg-background ring-1 ring-border/60 transition-shadow duration-300 hover:shadow-md",
        className,
      )}
    >
      <Link
        href={`/products/${product.slug}`}
        draggable={false}
        className="flex flex-1 flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <div className="relative aspect-4/5 overflow-hidden bg-[#f1efea] dark:bg-muted">
          {first ? (
            <Image
              src={first.url}
              alt={first.alt}
              fill
              preload={priority} // new
              draggable={false}
              sizes={sizes}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="grid size-full place-items-center text-xs text-muted-foreground">
              No image
            </div>
          )}

          {/* Second photo fades in on hover */}
          {second && (
            <Image
              src={second.url}
              alt=""
              fill
              draggable={false}
              sizes={sizes}
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}

          <DiscountBadge
            percent={discount}
            className="absolute left-2.5 top-2.5"
          />
        </div>

        <div className="space-y-1.5 p-3">
          {showMeta && (
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{product.categoryName}</span>
              <span className="inline-flex items-center gap-1 text-foreground">
                <Star
                  className="size-3.5 fill-amber-400 text-amber-300"
                  aria-hidden
                />
                {product.ratingAverage.toFixed(1)}
              </span>
            </div>
          )}

          <h3 className="truncate text-sm font-medium">{product.name}</h3>
          <Price price={product.price} comparePrice={product.comparePrice} />
          <ColorDots colors={product.colors} />
        </div>
      </Link>

      <ProductCardActions product={product} />
    </article>
  );
}
