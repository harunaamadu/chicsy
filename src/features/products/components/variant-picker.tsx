"use client";

import { Check, X } from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { siteConfig } from "@/config/site-config";
import { cn } from "@/lib/utils";

import type { VariantSelection } from "../hooks/use-variant-selection";
import type { ProductDetail } from "../types";
import { SizeGuideDialog } from "./size-guide-dialog";

type Props = { product: ProductDetail; selection: VariantSelection };

export function VariantPicker({ product, selection }: Props) {
  const {
    color,
    colorId,
    size,
    sizeError,
    allSizes,
    variant,
    inStock,
    variantFor,
    selectColor,
    selectSize,
    clear,
    isDirty,
  } = selection;

  return (
    <div className="space-y-5">
      {/* Colour */}
      {product.colors.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-sm">
            <span className="font-semibold">Color : </span>
            <span className="text-muted-foreground">{color?.name}</span>
          </p>
          <ul
            className="flex flex-wrap gap-2.5"
            role="radiogroup"
            aria-label="Colour"
          >
            {product.colors.map((c) => {
              const selected = c.id === colorId;
              const available = product.variants.some(
                (v) => v.colorId === c.id && v.stock > 0,
              );
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={`${c.name}${available ? "" : " (out of stock)"}`}
                    title={c.name}
                    onClick={() => selectColor(c.id)}
                    className={cn(
                      "relative grid size-7 place-items-center rounded-full ring-offset-2 ring-offset-background transition",
                      selected
                        ? "ring-2 ring-foreground"
                        : "ring-1 ring-border hover:ring-foreground/50",
                      !available && "opacity-40",
                    )}
                    style={{ backgroundColor: c.hex }}
                  >
                    {selected && (
                      <Check
                        className="size-3.5 text-white mix-blend-difference"
                        aria-hidden
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Size */}
      <div className="space-y-2.5">
        <p className="text-sm">
          <span className="font-semibold">Size : </span>
          <span
            className={cn(
              "text-muted-foreground",
              sizeError && "text-destructive",
            )}
          >
            {size ?? (sizeError ? "Please select a size" : "Select a size")}
          </span>
        </p>

        <ToggleGroup
          type="single"
          value={size ?? ""}
          onValueChange={(v) => selectSize(v || null)}
          aria-label="Size"
          aria-invalid={sizeError}
          className="flex flex-wrap justify-start gap-2"
        >
          {allSizes.map((s) => {
            const available = (variantFor(s)?.stock ?? 0) > 0;
            return (
              <ToggleGroupItem
                key={s}
                value={s}
                disabled={!available}
                aria-label={`Size ${s}${available ? "" : " (out of stock)"}`}
                className="h-10 min-w-12 rounded-md border bg-background px-3 text-xs font-medium data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground disabled:line-through disabled:opacity-40"
              >
                {s}
              </ToggleGroupItem>
            );
          })}
        </ToggleGroup>

        <SizeGuideDialog />
      </div>

      {/* Clear + stock */}
      <div className="flex flex-wrap items-center gap-3 text-xs">
        {isDirty && (
          <button
            type="button"
            onClick={clear}
            className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-foreground"
          >
            Clear <X className="size-3" aria-hidden />
          </button>
        )}
        <span
          className={cn(
            "rounded border px-2 py-0.5 font-medium",
            inStock
              ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"
              : "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300",
          )}
        >
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
        {variant &&
          variant.stock > 0 &&
          variant.stock <= siteConfig.commerce.lowStockThreshold && (
            <span className="text-amber-600">Only {variant.stock} left</span>
          )}
      </div>
    </div>
  );
}
