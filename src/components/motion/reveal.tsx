"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

type BaseProps = { children: ReactNode; className?: string };

/** Fades and slides a single block in when it enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  amount = 0.2,
}: BaseProps & { delay?: number; y?: number; amount?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Parent that triggers its <RevealItem> children one after another. */
export function RevealStagger({
  children,
  className,
  stagger = 0.06,
  delay = 0,
  amount = 0.25,
}: BaseProps & { stagger?: number; delay?: number; amount?: number }) {
  const reduceMotion = useReducedMotion();

  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial={reduceMotion ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  y = 20,
}: BaseProps & { y?: number }) {
  const variants: Variants = {
    hidden: { opacity: 0, y, scale: 0.92 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: EASE },
    },
  };

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
