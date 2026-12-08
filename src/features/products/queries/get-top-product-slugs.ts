import "server-only";

import { prisma } from "@/lib/prisma";

export async function getTopProductSlugs(limit = 20) {
  const rows = await prisma.product.findMany({
    where: { status: "ACTIVE" },
    orderBy: [
      { isFeatured: "desc" },
      { ratingCount: "desc" },
      { createdAt: "desc" },
    ],
    take: limit,
    select: { slug: true },
  });
  return rows.map((r) => r.slug);
}
