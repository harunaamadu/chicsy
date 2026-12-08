import { siteConfig } from "@/config/site-config";

export function formatPrice(cents: number) {
  return new Intl.NumberFormat(siteConfig.commerce.currencyLocale, {
    style: "currency",
    currency: siteConfig.commerce.currency,
  }).format(cents / 100);
}

export function getDiscountPercent(price: number, comparePrice?: number | null) {
  if (!comparePrice || comparePrice <= price) return 0;
  return Math.round(((comparePrice - price) / comparePrice) * 100);
}