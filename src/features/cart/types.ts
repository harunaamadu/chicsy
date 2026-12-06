export type CartItem = {
  variantId: string; // unique key: one product + colour + size
  productId: string;
  slug: string;
  name: string;
  image: string;
  color: string;
  size: string;
  price: number; // minor units (cents)
  comparePrice?: number | null;
  quantity: number;
  stock: number; // max the user can add
};

export type CartItemInput = Omit<CartItem, "quantity"> & { quantity?: number };
