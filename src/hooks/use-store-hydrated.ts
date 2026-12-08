"use client";

import { useEffect, useState } from "react";

import { type PersistApi, whenHydrated } from "@/lib/store-hydration";

export function useStoreHydrated(persist: PersistApi) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    whenHydrated(persist).then(() => active && setHydrated(true));
    return () => {
      active = false;
    };
  }, [persist]);

  return hydrated;
}
