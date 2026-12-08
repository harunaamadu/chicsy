import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { RawSearchParams } from "../schemas/product-filters.schema";

type Props = {
  page: number;
  pageCount: number;
  basePath: string;
  params: RawSearchParams;
};

function hrefFor(basePath: string, params: RawSearchParams, page: number) {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    const first = Array.isArray(value) ? value[0] : value;
    if (first && key !== "page") qs.set(key, first);
  }
  if (page > 1) qs.set("page", String(page));
  const s = qs.toString();
  return s ? `${basePath}?${s}` : basePath;
}

function pageWindow(page: number, count: number): (number | "gap")[] {
  const pages = [...new Set([1, count, page - 1, page, page + 1])]
    .filter((p) => p >= 1 && p <= count)
    .sort((a, b) => a - b);

  const out: (number | "gap")[] = [];
  pages.forEach((p, i) => {
    if (i > 0 && p - pages[i - 1] > 1) out.push("gap");
    out.push(p);
  });
  return out;
}

export function ShopPagination({ page, pageCount, basePath, params }: Props) {
  if (pageCount <= 1) return null;

  const icon = buttonVariants({ variant: "outline", size: "icon" });

  return (
    <nav aria-label="Pagination" className="mt-10 flex justify-center">
      <ul className="flex items-center gap-1.5">
        <li>
          {page > 1 ? (
            <Link
              href={hrefFor(basePath, params, page - 1)}
              aria-label="Previous page"
              className={icon}
            >
              <ChevronLeft className="size-4" />
            </Link>
          ) : (
            <span
              aria-hidden
              className={cn(icon, "pointer-events-none opacity-40")}
            >
              <ChevronLeft className="size-4" />
            </span>
          )}
        </li>

        {pageWindow(page, pageCount).map((item, i) =>
          item === "gap" ? (
            <li
              key={`gap-${i}`}
              aria-hidden
              className="px-1 text-muted-foreground"
            >
              …
            </li>
          ) : (
            <li key={item}>
              <Link
                href={hrefFor(basePath, params, item)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={buttonVariants({
                  variant: item === page ? "default" : "outline",
                  size: "icon",
                })}
              >
                {item}
              </Link>
            </li>
          ),
        )}

        <li>
          {page < pageCount ? (
            <Link
              href={hrefFor(basePath, params, page + 1)}
              aria-label="Next page"
              className={icon}
            >
              <ChevronRight className="size-4" />
            </Link>
          ) : (
            <span
              aria-hidden
              className={cn(icon, "pointer-events-none opacity-40")}
            >
              <ChevronRight className="size-4" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}
