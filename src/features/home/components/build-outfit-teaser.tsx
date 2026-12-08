"use client";

import Image from "next/image";
import Link from "next/link";

import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

import { outfitTeaserItems, outfitTeaserLook } from "../data/outfit-teaser";

const total = outfitTeaserItems.reduce((sum, item) => sum + item.price, 0);

/* Card width: scrolls below lg, equal-width columns from lg up */
const cardItem =
  "pl-0 basis-[44%] sm:basis-[30%] md:basis-[24%] lg:grow lg:basis-0";
const operatorItem = "pl-0 basis-auto";

function Operator({ symbol }: { symbol: "+" | "=" }) {
  return (
    <CarouselItem className={operatorItem} aria-hidden>
      <RevealItem className="grid h-full w-7 place-items-center sm:w-9">
        <span className="grid size-6 place-items-center rounded-full bg-background/70 text-sm leading-none text-foreground/80">
          {symbol}
        </span>
      </RevealItem>
    </CarouselItem>
  );
}

export function BuildOutfitTeaser() {
  return (
    <section
      aria-labelledby="build-outfit-heading"
      className="overflow-hidden rounded-3xl bg-[#f1f0eb] p-4 sm:p-6 lg:p-8 dark:bg-muted"
    >
      <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-center lg:gap-6 xl:grid-cols-[250px_minmax(0,1fr)]">
        {/* Left: copy + CTA */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-start lg:justify-center lg:gap-6">
          <div>
            <h2
              id="build-outfit-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Build Your Outfit
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Mix. Match. Make it yours.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            className="h-12 w-full px-8 sm:w-auto"
          >
            <Link href="/build-your-outfit">Start Building</Link>
          </Button>
        </div>

        {/* Right: the formula */}
        <RevealStagger stagger={0.1} amount={0.3} className="min-w-0">
          <Carousel
            opts={{
              align: "start",
              dragFree: true,
              containScroll: "trimSnaps",
            }}
            aria-label="Outfit pieces"
          >
            <CarouselContent className="ml-0 cursor-grab items-stretch active:cursor-grabbing">
              {outfitTeaserItems.map((item) => (
                <ItemGroup key={item.id} item={item} />
              ))}

              <Operator symbol="=" />

              {/* Your Look */}
              <CarouselItem className={cardItem}>
                <RevealItem className="h-full">
                  <Link
                    href="/build-your-outfit"
                    draggable={false}
                    className="group flex h-full flex-col rounded-2xl bg-background p-2.5 outline-none transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring sm:p-3"
                  >
                    <span className="relative block aspect-4/5 overflow-hidden rounded-xl bg-muted">
                      <Image
                        src={outfitTeaserLook.image}
                        alt={outfitTeaserLook.alt}
                        fill
                        draggable={false}
                        sizes="(min-width: 1024px) 15vw, (min-width: 640px) 30vw, 44vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-3 text-xs font-medium">
                      {outfitTeaserLook.name}
                    </span>
                    <span className="text-sm font-semibold font-mono tabular-nums">
                      {formatPrice(total)}
                    </span>
                  </Link>
                </RevealItem>
              </CarouselItem>
            </CarouselContent>
          </Carousel>
        </RevealStagger>
      </div>
    </section>
  );
}

/** One product card, followed by a "+" (the last item's "+" becomes the "=") */
function ItemGroup({ item }: { item: (typeof outfitTeaserItems)[number] }) {
  return (
    <>
      <CarouselItem className={cardItem}>
        <RevealItem className="h-full">
          <Link
            href={`/products/${item.slug}`}
            draggable={false}
            className={cn(
              "group flex h-full flex-col rounded-2xl bg-background p-2.5 outline-none sm:p-3",
              "transition-all duration-300 hover:-translate-y-1 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring",
            )}
          >
            <span className="relative block aspect-4/5 overflow-hidden rounded-xl">
              <Image
                src={item.image}
                alt=""
                fill
                draggable={false}
                sizes="(min-width: 1024px) 15vw, (min-width: 640px) 30vw, 44vw"
                className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105 dark:mix-blend-normal"
              />
            </span>
            <span className="mt-3 text-xs font-medium">{item.name}</span>
            <span className="text-sm font-mono tabular-nums text-muted-foreground">
              {formatPrice(item.price)}
            </span>
          </Link>
        </RevealItem>
      </CarouselItem>

      {item.id !== outfitTeaserItems.at(-1)?.id && <Operator symbol="+" />}
    </>
  );
}
