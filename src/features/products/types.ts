export type GenderKey = "men" | "women" | "unisex";

export type ProductCardData = {
  id: string;
  slug: string;
  name: string;
  price: number; // cents
  comparePrice: number | null;
  categoryName?: string;
  quickAdd?: {
    variantId: string;
    color: string;
    size: string;
    stock: number;
    price: number; // cents
  } | null; // set only when the product has exactly one variant
  gender: GenderKey;
  ratingAverage: number;
  ratingCount: number;
  images: { url: string; alt: string }[]; // up to 2 (second one shows on hover)
  colors: { id: string; name: string; hex: string }[];
};

export type FilterOptions = {
  colors: { id: string; name: string; hex: string }[];
  sizes: string[];
  maxPrice: number; // whole currency units, rounded up
};

export type ProductDetail = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number; // cents
  comparePrice: number | null;
  gender: GenderKey;
  brand: string | null;
  material: string | null;
  countryOfOrigin: string | null;
  tags: string[];
  ratingAverage: number;
  ratingCount: number;
  categoryId: string;
  category: { name: string; slug: string };
  images: { id: string; url: string; alt: string; colorId: string | null }[];
  colors: { id: string; name: string; hex: string }[];
  variants: {
    id: string;
    colorId: string;
    size: string;
    sku: string;
    stock: number;
    price: number; // priceOverride ?? product.price
  }[];
};
