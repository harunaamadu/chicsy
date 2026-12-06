"use server";

import { siteConfig } from "@/config/site-config";
import { prisma } from "@/lib/prisma";
import type { ActionResult } from "@/types/api";

import { newsletterSchema, type NewsletterInput } from "../schemas/newsletter.schema";

export async function subscribeAction(
  input: NewsletterInput,
): Promise<ActionResult<{ couponCode: string }>> {
  const parsed = newsletterSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Enter a valid email address" };
  }

  try {
    // Already subscribed is treated as success, so the form can't be used
    // to find out which emails are registered.
    await prisma.newsletterSubscriber.upsert({
      where: { email: parsed.data.email },
      update: {},
      create: { email: parsed.data.email, source: "footer" },
    });
  } catch {
    return { success: false, error: "Something went wrong. Please try again." };
  }

  return { success: true, data: { couponCode: siteConfig.welcomeOffer.couponCode } };
}