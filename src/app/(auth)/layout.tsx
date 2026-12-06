import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";
import { Logo } from "@/components/shared/logo";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center bg-muted/40 py-10">
      <Container className="max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-2xl border bg-background p-6 shadow-sm sm:p-8">
          {children}
        </div>
      </Container>
    </main>
  );
}
