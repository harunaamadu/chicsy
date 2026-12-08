"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { toast } from "sonner";

import {
  selectIsWishlisted,
  useWishlistStore,
} from "@/features/wishlist/store/wishlist-store";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Props = {
  productId: string;
  productName: string;
  className?: string;
};

export function WishlistButton({ productId, productName, className }: Props) {
  const mounted = useMounted();
  const stored = useWishlistStore(selectIsWishlisted(productId));
  const toggle = useWishlistStore((s) => s.toggle);

  const active = mounted && stored; // avoids a hydration mismatch

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-pressed={active}
      aria-label={`${active ? "Remove" : "Add"} ${productName} ${active ? "from" : "to"} wishlist`}
      onClick={() => {
        const added = toggle(productId);
        toast.success(added ? "Added to wishlist" : "Removed from wishlist");
      }}
      className={cn(
        "size-8 focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <motion.span
        key={String(active)}
        initial={{ scale: 1 }}
        animate={{ scale: active ? [1, 1.35, 1] : 1 }}
        transition={{ duration: 0.35 }}
        className="grid place-items-center"
      >
        <Heart
          className={cn("size-4", active && "fill-rose-500 text-rose-500")}
          aria-hidden
        />
      </motion.span>
    </Button>
  );
}
