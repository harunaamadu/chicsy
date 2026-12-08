import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

type PriceProps = {
  price: number;
  comparePrice?: number | null;
  className?: string;
};

export function Price({ price, comparePrice, className }: PriceProps) {
  const onSale = !!comparePrice && comparePrice > price;

  return (
    <p className={cn("flex items-baseline gap-2 text-[13px] tabular-nums", className)}>
      <span className="font-semibold">{formatPrice(price)}</span>
      {onSale && (
        <>
          <s className="text-xs text-muted-foreground">{formatPrice(comparePrice)}</s>
          <span className="sr-only">Original price</span>
        </>
      )}
    </p>
  );
}