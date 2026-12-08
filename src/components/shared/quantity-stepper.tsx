"use client";

import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  size?: "default" | "sm";
  className?: string;
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  disabled,
  size = "default",
  className,
}: Props) {
  const btn = cn(
    "grid place-items-center transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40",
    size === "sm" ? "size-8" : "size-11",
  );

  return (
    <div className={cn("inline-flex items-center rounded-md border", className)}>
      <button
        type="button"
        aria-label="Decrease quantity"
        className={btn}
        disabled={disabled || value <= min}
        onClick={() => onChange(value - 1)}
      >
        <Minus className={size === "sm" ? "size-3.5" : "size-4"} />
      </button>
      <span aria-live="polite" className={cn("text-center text-sm tabular-nums", size === "sm" ? "w-7" : "w-8")}>
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        className={btn}
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus className={size === "sm" ? "size-3.5" : "size-4"} />
      </button>
    </div>
  );
}