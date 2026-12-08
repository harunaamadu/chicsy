import "server-only";

import { prisma } from "@/lib/prisma";

export async function persistCart(
  userId: string,
  lines: { variantId: string; quantity: number }[],
) {
  await prisma.$transaction(async (tx) => {
    const cart = await tx.cart.upsert({
      where: { userId },
      create: { userId },
      update: {},
    });
    await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
    if (lines.length > 0) {
      await tx.cartItem.createMany({
        data: lines.map((l) => ({
          cartId: cart.id,
          variantId: l.variantId,
          quantity: l.quantity,
        })),
      });
    }
  });
}
