import { cn } from "@/lib/utils";

export function DiscountBadge({
  percent,
  className,
}: {
  percent: number;
  className?: string;
}) {
  if (percent <= 0) return null;

  return (
    <span
      className={cn(
        "rounded-md bg-background px-2 py-1 text-[11px] font-medium leading-none text-emerald-600 shadow-sm",
        className,
      )}
    >
      {percent}% off
    </span>
  );
}
