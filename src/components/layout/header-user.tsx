import { io } from "next/cache";
import { auth } from "@/auth";
import { UserMenu } from "./user-menu";

export async function HeaderUser() {
  await io();
  const session = await auth();
  return <UserMenu user={session?.user ?? null} />;
}