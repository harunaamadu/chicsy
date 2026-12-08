"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

type Changes = Record<string, string | string[] | null | undefined>;

export function useProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const push = useCallback(
    (next: URLSearchParams) => {
      const qs = next.toString();
      startTransition(() =>
        router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false }),
      );
    },
    [router, pathname],
  );

  /** Applies changes; any filter change goes back to page 1 unless `page` is passed. */
  const update = useCallback(
    (changes: Changes) => {
      const next = new URLSearchParams(params.toString());
      next.delete("page");
      for (const [key, raw] of Object.entries(changes)) {
        const value = Array.isArray(raw) ? raw.join(",") : raw;
        if (value) next.set(key, value);
        else next.delete(key);
      }
      push(next);
    },
    [params, push],
  );

  const toggle = useCallback(
    (key: string, value: string) => {
      const current = params.get(key)?.split(",").filter(Boolean) ?? [];
      update({
        [key]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      });
    },
    [params, update],
  );

  /** Clears every filter but keeps the chosen sort order. */
  const clear = useCallback(() => {
    const next = new URLSearchParams();
    const sort = params.get("sort");
    if (sort) next.set("sort", sort);
    push(next);
  }, [params, push]);

  const activeCount =
    ["gender", "color", "size", "tag", "q"].filter((k) => params.get(k))
      .length + (params.get("minPrice") || params.get("maxPrice") ? 1 : 0);

  return { params, update, toggle, clear, isPending, activeCount };
}
