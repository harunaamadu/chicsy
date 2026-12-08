"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";

import { siteConfig } from "@/config/site-config";
import { useCartStore } from "@/features/cart/store/cart-store";

import type { ProductDetail } from "../types";

type Variant = ProductDetail["variants"][number];
type Color = ProductDetail["colors"][number];

export function useVariantSelection(product: ProductDetail) {
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  const defaultColor =
    product.colors.find((c) =>
      product.variants.some((v) => v.colorId === c.id && v.stock > 0),
    ) ?? product.colors[0];

  const [colorId, setColorId] = useState<string | null>(
    defaultColor?.id ?? null,
  );
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const color = product.colors.find((c) => c.id === colorId) ?? null;
  const allSizes = useMemo(
    () => [...new Set(product.variants.map((v) => v.size))],
    [product.variants],
  );

  const variantFor = (s: string, c: string | null = colorId) =>
    product.variants.find((v) => v.colorId === c && v.size === s);

  const variant = size ? variantFor(size) : undefined;
  const colorStock = product.variants
    .filter((v) => v.colorId === colorId)
    .reduce((sum, v) => sum + v.stock, 0);

  const maxPerItem = siteConfig.commerce.maxQuantityPerItem;
  const inStock = variant ? variant.stock > 0 : colorStock > 0;
  const maxQuantity = Math.max(
    1,
    Math.min(variant?.stock ?? maxPerItem, maxPerItem),
  );
  const displayPrice = variant?.price ?? product.price;

  // Photos for the selected colour (plus any shared ones)
  const images = useMemo(() => {
    const forColor = product.images.filter(
      (i) => i.colorId === colorId || i.colorId === null,
    );
    return forColor.length ? forColor : product.images;
  }, [product.images, colorId]);

  const selectColor = (id: string) => {
    setColorId(id);
    // Drop the chosen size if it isn't available in the new colour
    if (size && !(variantFor(size, id)?.stock ?? 0)) setSize(null);
    setQuantity(1);
  };

  const selectSize = (next: string | null) => {
    setSize(next);
    setSizeError(false);
    setQuantity(1);
  };

  const clear = () => {
    setColorId(defaultColor?.id ?? null);
    setSize(null);
    setQuantity(1);
    setSizeError(false);
  };

  const isDirty = !!size || colorId !== (defaultColor?.id ?? null);

  /* ------------------------------ cart actions ----------------------------- */
  const validate = (): { variant: Variant; color: Color } | null => {
    if (!variant || !color) {
      setSizeError(true);
      toast.error("Please select a size");
      return null;
    }
    if (variant.stock < 1) {
      toast.error("This option is out of stock");
      return null;
    }
    return { variant, color };
  };

  const toCartInput = (v: Variant, c: Color) => ({
    variantId: v.id,
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: images[0]?.url ?? "",
    color: c.name,
    size: v.size,
    price: v.price,
    comparePrice: product.comparePrice,
    stock: v.stock,
  });

  const addToCart = () => {
    const selected = validate();
    if (!selected) return false;
    addItem({ ...toCartInput(selected.variant, selected.color), quantity });
    return true;
  };

  /**
   * Buy Now never stacks on top of an earlier Add To Cart:
   * - not in the cart yet: add it
   * - already in the cart: only raise the quantity if the shopper picked more
   */
  const buyNow = () => {
    const selected = validate();
    if (!selected) return false;

    const existing = useCartStore
      .getState()
      .items.find((i) => i.variantId === selected.variant.id);

    if (!existing) {
      addItem({ ...toCartInput(selected.variant, selected.color), quantity });
    } else if (existing.quantity < quantity) {
      updateQuantity(selected.variant.id, quantity);
    }
    return true;
  };

  return {
    color,
    colorId,
    size,
    sizeError,
    quantity,
    setQuantity,
    allSizes,
    variant,
    variantFor,
    inStock,
    maxQuantity,
    displayPrice,
    images,
    isDirty,
    selectColor,
    selectSize,
    clear,
    addToCart,
    buyNow,
  };
}

export type VariantSelection = ReturnType<typeof useVariantSelection>;
