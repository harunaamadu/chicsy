import { Suspense, type ReactNode } from "react";

import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { StoreSyncGate } from "@/components/providers/store-sync-gate";
import { CartDrawer } from "@/features/cart/components/cart-drawer";
import { QuickViewDialog } from "@/features/products/components/quick-view-dialog";

export default function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="flex-1">{children}</main>

      {/* Room for the fixed bottom nav on phones */}
      <div className="pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <Footer />
      </div>

      <CartDrawer />
      <QuickViewDialog />
      <MobileBottomNav />

      <Suspense fallback={null}>
        <StoreSyncGate />
      </Suspense>
    </>
  );
}
