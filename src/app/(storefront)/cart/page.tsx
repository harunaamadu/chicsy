import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { CartView } from "@/features/cart/components/cart-view";

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false }, // personal page, keep it out of search results
};

export default function CartPage() {
  return (
    <>
      <PageHeader
        title="Shopping Cart"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]}
      />
      <Container className="py-8 sm:py-12">
        <CartView />
      </Container>
    </>
  );
}
