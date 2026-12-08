import { ShoppingBag } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { cloudinaryUrl } from "@/lib/cloudinary";

export function EmptyCart({ onNavigate }: { onNavigate?: () => void }) {
  const emptyBagImage =
    "v1788536345/ChatGPT_Image_Sep_4_2026_03_35_42_PM_xp2lho.png";

  return (
    <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
      <span className="relative grid w-fit aspect-square place-items-center rounded-full bg-muted">
        <Image
          src={cloudinaryUrl(emptyBagImage)}
          alt="empty-bag-vector"
          className="size-30"
          width={80}
          height={80}
          aria-hidden
        />
      </span>
      <div className="space-y-1">
        <p className="font-semibold text-xl">Your cart is empty</p>
        <p className="text-sm text-muted-foreground">
          Looks like you haven't added anything yet.
        </p>
      </div>
      <Button asChild onClick={onNavigate} className="font-semibold px-6" size="lg">
        <Link href="/shop">Start shopping</Link>
      </Button>
    </div>
  );
}
