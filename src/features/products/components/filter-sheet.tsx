"use client";

import { SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { useProductFilters } from "../hooks/use-product-filters";
import type { FilterOptions } from "../types";
import { FilterPanel } from "./filter-panel";

export function FilterSheet({ options }: { options: FilterOptions }) {
  const { activeCount } = useProductFilters();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 gap-2 lg:hidden">
          <SlidersHorizontal className="size-4" aria-hidden />
          Filters
          {activeCount > 0 && (
            <span className="grid size-5 place-items-center rounded-full bg-foreground text-[11px] text-background">
              {activeCount}
            </span>
          )}
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="flex w-[85vw] max-w-sm flex-col gap-0 p-0"
      >
        <SheetHeader className="border-b p-4">
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription className="sr-only">
            Narrow down the products shown.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="min-h-0 flex-1 px-4 py-2">
          <FilterPanel options={options} />
        </ScrollArea>

        <SheetFooter className="border-t p-4">
          <SheetClose asChild>
            <Button className="w-full">View results</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
