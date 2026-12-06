"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { HeroSlideData } from "../data/hero-slides";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

type Props = {
  slide: HeroSlideData;
  index: number;
  isActive: boolean;
};

export function HeroSlide({ slide, index, isActive }: Props) {
  const reduceMotion = useReducedMotion();
  const Heading = index === 0 ? motion.h1 : motion.h2; // only one <h1> per page

  return (
    <div
      // Off-screen slides can't be tabbed into
      inert={!isActive}
      className="grid md:min-h-115 md:grid-cols-[1.05fr_1fr] lg:min-h-135 xl:min-h-150"
    >
      {/* Text */}
      <motion.div
        variants={container}
        initial={reduceMotion ? "show" : "hidden"}
        animate={reduceMotion || isActive ? "show" : "hidden"}
        className="flex flex-col justify-center px-6 pb-6 pt-8 sm:px-10 md:py-10 lg:px-14 xl:px-16"
      >
        <Heading
          variants={item}
          className="max-w-[12ch] text-pretty font-semibold md:font-bold text-[2.5rem] leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          {slide.title}
        </Heading>

        <motion.p
          variants={item}
          className="mt-4 max-w-md text-base text-muted-foreground sm:text-lg"
        >
          {slide.subtitle}
        </motion.p>

        <motion.div variants={item} className="mt-6 flex gap-3 sm:mt-8">
          <Button
            asChild
            size="lg"
            className="h-12 flex-1 font-semibold px-8 sm:flex-none"
          >
            <Link href={slide.primaryCta.href}>{slide.primaryCta.label}</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="h-12 flex-1 font-semibold px-8 sm:flex-none"
          >
            <Link href={slide.secondaryCta.href}>
              {slide.secondaryCta.label}
            </Link>
          </Button>
        </motion.div>
      </motion.div>

      {/* Image: stacked on mobile, fades into the background from md up */}
      <div
        className={cn(
          "relative aspect-4/3 sm:aspect-16/10 md:aspect-auto",
          "md:mask-[linear-gradient(to_right,transparent,#000_30%)]",
        )}
      >
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ scale: reduceMotion || isActive ? 1 : 1.06 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Image
            src={slide.image.src}
            alt={slide.image.alt}
            fill
            preload={index === 0}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-right"
          />
        </motion.div>
      </div>
    </div>
  );
}
