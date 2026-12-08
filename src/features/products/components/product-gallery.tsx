"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useState, type KeyboardEvent } from "react";

import { cn } from "@/lib/utils";

type GalleryImage = { id: string; url: string; alt: string };

export function ProductGallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  const go = useCallback(
    (direction: number) => setIndex((i) => (i + direction + count) % count),
    [count],
  );

  if (count === 0) {
    return (
      <div className="grid aspect-4/5 place-items-center rounded-xl bg-muted text-sm text-muted-foreground">
        No image available
      </div>
    );
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Product images"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="space-y-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Main image */}
      <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-[#f1efea] sm:aspect-square lg:aspect-4/5 dark:bg-muted">
        <AnimatePresence initial={false}>
          <motion.div
            key={images[index].id}
            className="absolute inset-0 touch-pan-y"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            drag={count > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            <Image
              src={images[index].url}
              alt={images[index].alt}
              fill
              priority={index === 0}
              draggable={false}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => go(-1)}
              className="absolute left-0 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-r-md bg-primary text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => go(1)}
              className="absolute right-0 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-l-md bg-background shadow transition-colors hover:bg-muted"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {count > 1 && (
        <ul className="flex gap-3 overflow-x-auto pb-1">
          {images.map((image, i) => (
            <li key={image.id} className="w-[calc(25%-9px)] shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "relative block aspect-4/5 w-full overflow-hidden rounded-md bg-[#f1efea] ring-offset-2 ring-offset-background transition dark:bg-muted",
                  i === index
                    ? "ring-2 ring-primary"
                    : "opacity-70 hover:opacity-100",
                )}
              >
                <Image
                  src={image.url}
                  alt=""
                  fill
                  draggable={false}
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
