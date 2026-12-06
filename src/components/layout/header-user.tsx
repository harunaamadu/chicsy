import { auth } from "@/auth";

import { UserMenu } from "./user-menu";

export async function HeaderUser() {
  const session = await auth();
  return <UserMenu user={session?.user ?? null} />;
}