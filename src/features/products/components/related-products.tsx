import { Reveal } from "@/components/motion/reveal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { getRelatedProducts } from "../queries/get-related-products";
import type { ProductDetail } from "../types";
import { ProductCard } from "./product-card";

export async function RelatedProducts({ product }: { product: ProductDetail }) {
  const products = await getRelatedProducts({
    productId: product.id,
    categoryId: product.categoryId,
    gender: product.gender,
  });

  if (products.length === 0) return null;

  return (
    <Reveal>
      <section aria-labelledby="related-heading" className="space-y-8">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Related Products</p>
          <h2
            id="related-heading"
            className="mt-1 font-semibold text-3xl tracking-tight sm:text-4xl"
          >
            Explore Related Products
          </h2>
        </div>

        <Carousel
          opts={{ align: "start", dragFree: true, containScroll: "trimSnaps" }}
        >
          <CarouselContent className="-ml-3 cursor-grab active:cursor-grabbing sm:-ml-4">
            {products.map((p) => (
              <CarouselItem
                key={p.id}
                className="basis-[62%] pl-3 sm:basis-1/3 sm:pl-4 lg:basis-1/4"
              >
                <ProductCard product={p} showMeta />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-3 size-9 border-0 bg-background shadow-md max-md:hidden disabled:hidden" />
          <CarouselNext className="-right-3 size-9 border-0 bg-background shadow-md max-md:hidden disabled:hidden" />
        </Carousel>
      </section>
    </Reveal>
  );
}
