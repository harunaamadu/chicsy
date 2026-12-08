"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { CountBadge } from "@/components/shared/count-badge";
import { mobileBottomNav } from "@/config/site-config";
import {
  selectWishlistCount,
  useWishlistStore,
} from "@/features/wishlist/store/wishlist-store";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();
  const mounted = useMounted();
  const wishlistCount = useWishlistStore(selectWishlistCount);

  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-5">
        {mobileBottomNav.map(({ label, href, icon: Icon }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);
          const isWishlist = href === "/wishlist";

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-14 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="relative">
                  {Icon && (
                    <Icon
                      className="size-5"
                      strokeWidth={active ? 2.25 : 1.75}
                      aria-hidden
                    />
                  )}
                  {isWishlist && (
                    <CountBadge count={mounted ? wishlistCount : 0} />
                  )}
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
