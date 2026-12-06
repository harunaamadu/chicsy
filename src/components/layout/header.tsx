import { Suspense } from "react";

import { CartButton } from "@/features/cart/components/cart-button";
import { WishlistLink } from "@/features/wishlist/components/wishlist-link";
import { Skeleton } from "@/components/ui/skeleton";

import { Container } from "./container";
import { HeaderSearch } from "./header-search";
import { HeaderUser } from "./header-user";
import { MainNav } from "./main-nav";
import { MobileMenu } from "./mobile-menu";
import { Logo } from "../shared/logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <Container className="flex h-16 items-center justify-between gap-4">
        {/* Left: mobile menu + logo */}
        <div className="flex items-center gap-1">
          <MobileMenu />
          <Logo />
        </div>

        {/* Centre: nav (desktop) */}
        <MainNav />

        {/* Right: actions */}
        <div className="flex items-center gap-2.5">
          <HeaderSearch />
          <WishlistLink />
          <CartButton />
          <div className="ml-1 grid size-9 place-items-center">
            <Suspense fallback={<Skeleton className="size-8 rounded-full" />}>
              <HeaderUser />
            </Suspense>
          </div>
        </div>
      </Container>
    </header>
  );
}