import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/lib/prisma";

export async function getCategoryBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");

  return prisma.category.findUnique({
    where: { slug },
    select: { id: true, name: true, slug: true },
  });
}
