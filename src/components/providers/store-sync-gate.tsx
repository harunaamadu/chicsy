import { auth } from "@/auth";

import { StoreSync } from "./store-sync";

export async function StoreSyncGate() {
  const session = await auth();
  return <StoreSync userId={session?.user?.id ?? null} />;
}
