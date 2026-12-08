import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <Container className="grid min-h-[50vh] place-items-center text-center">
      <div className="space-y-4">
        <h1 className="font-bold text-4xl">Product not found</h1>
        <p className="text-muted-foreground">
          It may have been removed or the link is incorrect.
        </p>
        <Button asChild className="px-6 font-semibold" size="lg">
          <Link href="/shop">Back to shop</Link>
        </Button>
      </div>
    </Container>
  );
}
