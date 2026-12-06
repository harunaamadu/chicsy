import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";

import { PrismaClient } from "../src/generated/prisma/client";

config({ path: ".env.local" });

async function main() {
  const email = process.argv[2]?.trim();
  if (!email) {
    console.error("Usage: npx tsx scripts/make-admin.ts <email>");
    process.exit(1);
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, role: true },
    });
    console.log(`Users in this database (${users.length}):`);
    console.table(users);

    const user = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" } },
    });

    if (!user) {
      console.error(`\nNo user with email "${email}" in this database.`);
      process.exit(1);
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: { role: "ADMIN" },
      select: { email: true, role: true },
    });
    console.log(`\n${updated.email} is now ${updated.role}`);
  } catch (error) {
    console.error("Script failed:", error); // the real error, not a guess
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
