"use client";

import { useState } from "react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { genders } from "@/config/site-config";
import { ProductCard } from "@/features/products/components/product-card";
import type { GenderKey, ProductCardData } from "@/features/products/types";

type Props = { productsByGender: Record<GenderKey, ProductCardData[]> };

export function NewArrivalsTabs({ productsByGender }: Props) {
  // Only show tabs that actually have products
  const tabs = genders.filter((g) => productsByGender[g.value].length > 0);
  const [active, setActive] = useState<GenderKey>(tabs[0]?.value ?? "men");

  if (tabs.length === 0) return null;

  return (
    <Reveal>
      <section aria-labelledby="new-arrivals-heading">
        <Tabs value={active} onValueChange={(v) => setActive(v as GenderKey)}>
          <SectionHeading
            id="new-arrivals-heading"
            title="New Arrivals"
            href={`/new-in?gender=${active}`}
          >
            <TabsList className="h-auto gap-6 bg-transparent p-0 sm:ml-2">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent bg-transparent px-0 pb-1.5 pt-0 text-sm text-muted-foreground shadow-none hover:text-foreground data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none dark:data-[state=active]:border-foreground dark:data-[state=active]:bg-transparent"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </SectionHeading>

          {tabs.map((tab) => (
            <TabsContent
              key={tab.value}
              value={tab.value}
              className="mt-5 animate-in fade-in-0 duration-300 sm:mt-6"
            >
              <Carousel
                opts={{
                  align: "start",
                  dragFree: true,
                  containScroll: "trimSnaps",
                  slidesToScroll: "auto",
                  duration: 35,
                }}
                aria-label={`New arrivals for ${tab.label}`}
              >
                <CarouselContent className="-ml-3 cursor-grab active:cursor-grabbing sm:-ml-4">
                  {productsByGender[tab.value].map((product, i) => (
                    <CarouselItem
                      key={product.id}
                      className="basis-[46%] pl-3 sm:basis-1/3 sm:pl-4 md:basis-1/4 lg:basis-1/5"
                    >
                      <ProductCard product={product} priority={i < 2} />
                    </CarouselItem>
                  ))}
                </CarouselContent>

                <CarouselPrevious className="-left-3 size-9 border-0 bg-background shadow-md max-md:hidden disabled:hidden" />
                <CarouselNext className="-right-3 size-9 border-0 bg-background shadow-md max-md:hidden disabled:hidden" />
              </Carousel>
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </Reveal>
  );
}
