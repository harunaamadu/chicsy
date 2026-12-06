"use client";

import type { Session } from "next-auth";
import type { ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import { GsapProvider } from "./gsap-provider";
import { SessionProvider } from "./session-provider";
import { StoreHydration } from "./store-hydration";
import { ThemeProvider } from "./theme-provider";

export function AppProviders({
  children,
  session,
}: {
  children: ReactNode;
  session?: Session | null;
}) {
  return (
    <SessionProvider session={session}>
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem
        disableTransitionOnChange
      >
        <TooltipProvider delayDuration={200}>
          <GsapProvider>
            <StoreHydration />
            {children}
            <Toaster position="top-right" richColors />
          </GsapProvider>
        </TooltipProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
