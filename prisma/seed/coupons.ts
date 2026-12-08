import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";

import { PrismaClient } from "../../src/generated/prisma/client";

config({ path: ".env.local" });

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  await prisma.coupon.upsert({
    where: { code: "WELCOME25" }, // keep in sync with siteConfig.welcomeOffer.couponCode
    update: {},
    create: {
      code: "WELCOME25",
      type: "PERCENT",
      value: 25,
      firstOrderOnly: true,
    },
  });

  await prisma.coupon.upsert({
    where: { code: "SAVE10" },
    update: {},
    create: { code: "SAVE10", type: "FIXED", value: 1000, minOrder: 5000 }, // $10 off $50+
  });

  console.log("Seeded coupons.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
