"use server";

import { revalidateTag, updateTag } from "next/cache";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { ActionResult } from "@/types/api";

import {
  REVIEW_AUTH_ERROR,
  reviewSchema,
  type ReviewInput,
} from "../schemas/review.schema";

export async function createReviewAction(
  input: ReviewInput,
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) return { success: false, error: REVIEW_AUTH_ERROR };

  const parsed = reviewSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the errors below",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { productId, rating, title, body } = parsed.data;
  const userId = session.user.id;

  // Verified purchase = the user has a paid order containing this product
  const purchase = await prisma.orderItem.findFirst({
    where: { variant: { productId }, order: { userId, paymentStatus: "PAID" } },
    select: { id: true },
  });

  const slug = await prisma.$transaction(async (tx) => {
    await tx.review.upsert({
      where: { userId_productId: { userId, productId } },
      create: {
        userId,
        productId,
        rating,
        title,
        body,
        isVerifiedPurchase: !!purchase,
      },
      update: { rating, title, body, isVerifiedPurchase: !!purchase },
    });

    const stats = await tx.review.aggregate({
      where: { productId, status: "APPROVED" },
      _avg: { rating: true },
      _count: { rating: true },
    });

    const product = await tx.product.update({
      where: { id: productId },
      data: {
        ratingAverage: stats._avg.rating ?? 0,
        ratingCount: stats._count.rating,
      },
      select: { slug: true },
    });

    return product.slug;
  });

  updateTag(`reviews:${productId}`);
  updateTag(`product:${slug}`);

  // Shared lists (cards, related, shop): refresh in the background
  revalidateTag("products", "max");

  return { success: true };
}
