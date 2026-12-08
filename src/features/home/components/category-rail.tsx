"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { RevealItem, RevealStagger } from "@/components/motion/reveal";
import { categories } from "@/config/site-config";

export function CategoryRail() {
  return (
    <section aria-labelledby="category-rail-heading">
      <h2 id="category-rail-heading" className="sr-only">
        Shop by category
      </h2>

      <RevealStagger stagger={0.07}>
        <Carousel
          opts={{
            align: "start",
            dragFree: true, // momentum scrolling when dragging or swiping
            containScroll: "trimSnaps", // no empty space after the last item
            slidesToScroll: "auto", // arrows move one "page" at a time
            duration: 35, // slower, smoother arrow scrolling
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-3 cursor-grab active:cursor-grabbing sm:-ml-4">
            {categories.map((category) => (
              <CarouselItem
                key={category.slug}
                className="basis-[27%] pl-3 sm:basis-1/5 sm:pl-4 md:basis-1/6 lg:basis-[12.5%]"
              >
                <RevealItem>
                  <Link
                    href={`/shop/${category.slug}`}
                    draggable={false}
                    className="group flex flex-col items-center gap-3 outline-none"
                  >
                    <span className="relative flex items-center justify-center aspect-square w-full overflow-hidden rounded-full group-focus-visible:ring-2 group-focus-visible:ring-ring">
                      <Image
                        src={category.image}
                        alt={category.slug + "thumbnail"}
                        fill
                        draggable={false}
                        sizes="(min-width: 1024px) 150px, (min-width: 640px) 230px, 200px"
                        className="object-cover w-full h-full mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-110 dark:mix-blend-normal"
                      />
                    </span>

                    <span className="text-center text-xs font-medium text-foreground/80 transition-colors group-hover:text-foreground sm:text-xs">
                      {category.label}
                    </span>
                  </Link>
                </RevealItem>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Arrows: desktop only, and hidden when there's nothing to scroll */}
          <CarouselPrevious
            className="-left-2 top-1/3 -translate-y-4/5
           size-9 border-0 bg-background shadow-md max-md:hidden disabled:hidden animate-none"
          />
          <CarouselNext
            className="-right-2 top-1/3 -translate-y-4/5
           size-9 border-0 bg-background shadow-md max-md:hidden disabled:hidden animate-none"
          />
        </Carousel>
      </RevealStagger>
    </section>
  );
}
