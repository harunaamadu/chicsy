"use client";

import { X } from "lucide-react";

import { genders } from "@/config/site-config";
import { formatPrice } from "@/lib/format";

import { useProductFilters } from "../hooks/use-product-filters";

export function ActiveFilters() {
  const { params, update, toggle, clear } = useProductFilters();

  const chips: { key: string; label: string; remove: () => void }[] = [];

  const q = params.get("q");
  if (q)
    chips.push({
      key: "q",
      label: `“${q}”`,
      remove: () => update({ q: null }),
    });

  const gender = params.get("gender");
  if (gender) {
    chips.push({
      key: "gender",
      label: genders.find((g) => g.value === gender)?.label ?? gender,
      remove: () => update({ gender: null }),
    });
  }

  for (const c of params.get("color")?.split(",").filter(Boolean) ?? []) {
    chips.push({
      key: `color-${c}`,
      label: c,
      remove: () => toggle("color", c),
    });
  }
  for (const s of params.get("size")?.split(",").filter(Boolean) ?? []) {
    chips.push({
      key: `size-${s}`,
      label: `Size ${s}`,
      remove: () => toggle("size", s),
    });
  }

  const tag = params.get("tag");
  if (tag)
    chips.push({
      key: "tag",
      label: `Tag: ${tag}`,
      remove: () => update({ tag: null }),
    });

  const min = params.get("minPrice");
  const max = params.get("maxPrice");
  if (min || max) {
    chips.push({
      key: "price",
      label: `${formatPrice(Number(min ?? 0) * 100)} – ${max ? formatPrice(Number(max) * 100) : "any"}`,
      remove: () => update({ minPrice: null, maxPrice: null }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <ul
      className="flex flex-wrap items-center gap-2"
      aria-label="Active filters"
    >
      {chips.map((chip) => (
        <li key={chip.key}>
          <button
            type="button"
            onClick={chip.remove}
            aria-label={`Remove filter: ${chip.label}`}
            className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1 text-xs hover:bg-muted"
          >
            {chip.label}
            <X className="size-3" aria-hidden />
          </button>
        </li>
      ))}
      <li>
        <button
          type="button"
          onClick={clear}
          className="text-xs underline underline-offset-4"
        >
          Clear all
        </button>
      </li>
    </ul>
  );
}
