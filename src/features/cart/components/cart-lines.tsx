"use client";

import { AnimatePresence, motion } from "framer-motion";

import type { CartItem } from "../types";
import { CartLine } from "./cart-line";

type Props = { items: CartItem[]; compact?: boolean; onNavigate?: () => void };

export function CartLines({ items, compact, onNavigate }: Props) {
  return (
    <ul className="divide-y">
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <motion.li
            key={item.variantId}
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden py-4 first:pt-0"
          >
            <CartLine item={item} compact={compact} onNavigate={onNavigate} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
