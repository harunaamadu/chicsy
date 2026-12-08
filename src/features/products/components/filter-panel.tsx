"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { genders } from "@/config/site-config";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

import { useProductFilters } from "../hooks/use-product-filters";
import type { FilterOptions } from "../types";

const chip =
  "h-9 rounded-md border bg-background px-4 text-xs font-medium data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background";

export function FilterPanel({ options }: { options: FilterOptions }) {
  const { params, update, toggle, clear, activeCount } = useProductFilters();

  const gender = params.get("gender") ?? "";
  const colors = params.get("color")?.split(",").filter(Boolean) ?? [];
  const sizes = params.get("size")?.split(",").filter(Boolean) ?? [];
  const min = Math.max(0, Number(params.get("minPrice") ?? 0) || 0);
  const max = Math.min(
    options.maxPrice,
    Number(params.get("maxPrice") ?? options.maxPrice) || options.maxPrice,
  );

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="font-medium text-lg">Filters</h2>
        {activeCount > 0 && (
          <Button
            variant="destructive"
            size="sm"
            onClick={clear}
            className="text-xs"
          >
            Clear all ({activeCount})
          </Button>
        )}
      </div>

      <Accordion
        type="multiple"
        defaultValue={["gender", "color", "size", "price"]}
      >
        <AccordionItem value="gender">
          <AccordionTrigger className="text-sm">Gender</AccordionTrigger>
          <AccordionContent>
            <ToggleGroup
              type="single"
              value={gender}
              onValueChange={(v) => update({ gender: v || null })}
              aria-label="Gender"
              className="flex flex-wrap justify-start gap-2"
            >
              {genders.map((g) => (
                <ToggleGroupItem key={g.value} value={g.value} className={chip}>
                  {g.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </AccordionContent>
        </AccordionItem>

        {options.colors.length > 0 && (
          <AccordionItem value="color">
            <AccordionTrigger className="text-sm">Colour</AccordionTrigger>
            <AccordionContent>
              <ul className="flex flex-wrap gap-2.5 p-1">
                {options.colors.map((c) => {
                  const on = colors.includes(c.name);
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        aria-label={c.name}
                        title={c.name}
                        onClick={() => toggle("color", c.name)}
                        style={{ backgroundColor: c.hex }}
                        className={cn(
                          "grid size-7 place-items-center rounded-full ring-offset-2 ring-offset-background transition",
                          on
                            ? "ring-2 ring-foreground"
                            : "ring-1 ring-border hover:ring-foreground/50",
                        )}
                      >
                        {on && (
                          <Check
                            className="size-3.5 text-white mix-blend-difference"
                            aria-hidden
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </AccordionContent>
          </AccordionItem>
        )}

        {options.sizes.length > 0 && (
          <AccordionItem value="size">
            <AccordionTrigger className="text-sm">Size</AccordionTrigger>
            <AccordionContent>
              <ToggleGroup
                type="multiple"
                value={sizes}
                onValueChange={(v) => update({ size: v })}
                aria-label="Size"
                className="flex flex-wrap justify-start gap-2"
              >
                {options.sizes.map((s) => (
                  <ToggleGroupItem
                    key={s}
                    value={s}
                    className={cn(chip, "min-w-11 px-3")}
                  >
                    {s}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </AccordionContent>
          </AccordionItem>
        )}

        <AccordionItem value="price" className="border-b-0">
          <AccordionTrigger className="text-sm">Price</AccordionTrigger>
          <AccordionContent>
            {/* key re-syncs the slider when the URL changes (e.g. after "Clear all") */}
            <PriceFilter
              key={`${min}-${max}`}
              bounds={options.maxPrice}
              min={min}
              max={max}
              onCommit={(lo, hi) =>
                update({
                  minPrice: lo > 0 ? String(lo) : null,
                  maxPrice: hi < options.maxPrice ? String(hi) : null,
                })
              }
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

function PriceFilter({
  bounds,
  min,
  max,
  onCommit,
}: {
  bounds: number;
  min: number;
  max: number;
  onCommit: (min: number, max: number) => void;
}) {
  const [range, setRange] = useState<[number, number]>([min, max]);

  return (
    <div className="space-y-3 px-1 pt-2">
      <Slider
        min={0}
        max={bounds}
        step={5}
        minStepsBetweenThumbs={1}
        value={range}
        onValueChange={(v) => setRange([v[0], v[1]])}
        onValueCommit={(v) => onCommit(v[0], v[1])}
        aria-label="Price range"
      />
      <div className="flex justify-between text-xs tabular-nums text-muted-foreground">
        <span>{formatPrice(range[0] * 100)}</span>
        <span>{formatPrice(range[1] * 100)}</span>
      </div>
    </div>
  );
}
