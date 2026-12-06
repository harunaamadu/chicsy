"use server";

import { AuthError } from "next-auth";

import { signIn } from "@/auth";
import type { ActionResult } from "@/types/api";

import { signInSchema, type SignInInput } from "../schemas/auth.schema";

export async function signInAction(input: SignInInput): Promise<ActionResult> {
  const parsed = signInSchema.safeParse(input);
  if (!parsed.success)
    return { success: false, error: "Invalid email or password" };

  try {
    await signIn("credentials", { ...parsed.data, redirect: false });
    return { success: true };
  } catch (e) {
    if (e instanceof AuthError) {
      return { success: false, error: "Invalid email or password" };
    }
    throw e;
  }
}
