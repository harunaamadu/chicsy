import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";

import { PrismaClient } from "../../src/generated/prisma/client";
import { cloudinaryUrl } from "@/lib/cloudinary";

config({ path: ".env.local" });

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const img = (path: string) =>
  `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto/${path}`;

const COLORS = [
  { name: "Olive", hex: "#6f7f5b" },
  { name: "Dark_Olive", hex: "#3a2e24" },
  { name: "Stone", hex: "#c9bfa9" },
  { name: "Black", hex: "#1b1b1b" },
  { name: "Cream", hex: "#eee6d6" },
  { name: "Navy", hex: "#1f3a5f" },
  { name: "Sky", hex: "#b9cde4" },
];

const SIZES = ["S", "M", "L", "XL"];

// Replace the image paths with your own Cloudinary uploads
const PRODUCTS = [
  {
    slug: "burberry-ekd-print-cotton-t-shirt",
    name: "Burberry EKD Print Cotton T-Shirt",
    price: 1999,
    gender: "MEN",
    image: "v1786374569/P01014614_mlpq8m.webp",
    colors: ["Dark_Olive", "Stone", "Black", "Cream"],
  },
  {
    slug: "linen-blend-shirt",
    name: "Linen Blend Shirt",
    price: 3499,
    gender: "WOMEN",
    colors: ["Navy", "Sky", "Stone"],
    image: "v0000000000/shirt_1.jpg",
  },
  {
    slug: "etro-paisley-linen-bowling-shirt",
    name: "Etro Paisley Linen Bowling Shirt",
    price: 47000,
    compare: 49000,
    gender: "MEN",
    colors: ["Navy", "Sky", "Cream"],
    image: "v1786374564/P01049701_tqprod.webp",
  },
  {
    slug: "everyday-hoodie",
    name: "Everyday Hoodie",
    price: 4499,
    gender: "UNISEX",
    colors: ["Navy", "Stone", "Cream"],
    image: "v0000000000/hoodie_1.jpg",
  },
  {
    slug: "denim-jacket",
    name: "Denim Jacket",
    price: 5999,
    compare: 7999,
    gender: "WOMEN",
    colors: ["Olive", "Black", "Cream"],
    image: "v0000000000/jacket_1.jpg",
  },
  {
    slug: "canvas-cap",
    name: "Canvas Cap",
    price: 1499,
    gender: "UNISEX",
    colors: ["Olive", "Stone"],
    image: "v0000000000/cap_1.jpg",
  },
] as const;

async function main() {
  const category = await prisma.category.upsert({
    where: { slug: "new-in" },
    update: {},
    create: { name: "New In", slug: "new-in" },
  });

  const colorIds = new Map<string, string>();
  for (const c of COLORS) {
    const color = await prisma.color.upsert({
      where: { name: c.name },
      update: { hex: c.hex },
      create: c,
    });
    colorIds.set(c.name, color.id);
  }

  for (const p of PRODUCTS) {
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        name: p.name,
        description: `${p.name}, made for everyday comfort.`,
        price: p.price,
        comparePrice: "compare" in p ? p.compare : null,
        gender: p.gender,
        status: "ACTIVE",
        isNew: true,
        categoryId: category.id,
        brand: "Chicsy",
        material: "100% Cotton",
        countryOfOrigin: "Ghana",
        tags: [
          p.gender === "MEN"
            ? "Men"
            : p.gender === "WOMEN"
              ? "Women"
              : "Unisex",
          "Casual",
          "Everyday",
        ],
      },
    });

    await prisma.productImage.deleteMany({ where: { productId: product.id } });
    await prisma.productImage.create({
      data: {
        productId: product.id,
        url: img(p.image),
        alt: p.name,
        sortOrder: 0,
      },
    });

    for (const colorName of p.colors) {
      for (const size of SIZES) {
        const colorId = colorIds.get(colorName)!;
        await prisma.productVariant.upsert({
          where: {
            productId_colorId_size: { productId: product.id, colorId, size },
          },
          update: {},
          create: {
            productId: product.id,
            colorId,
            size,
            stock: 20,
            sku: `${p.slug}-${colorName}-${size}`
              .toUpperCase()
              .replace(/\s+/g, "-"),
          },
        });
      }
    }
  }

  console.log("Seeded new arrivals.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
