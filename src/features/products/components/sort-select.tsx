"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { sortOptions } from "@/config/site-config";

import { useProductFilters } from "../hooks/use-product-filters";

export function SortSelect() {
  const { params, update } = useProductFilters();
  const current = params.get("sort");
  const value = sortOptions.some((o) => o.value === current)
    ? current!
    : "newest";

  return (
    <Select
      value={value}
      onValueChange={(v) => update({ sort: v === "newest" ? null : v })}
    >
      <SelectTrigger className="h-9 w-47.5" aria-label="Sort products">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {sortOptions.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
