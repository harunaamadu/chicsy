export type AppliedCoupon = {
  code: string;
  type: "PERCENT" | "FIXED";
  value: number; // percent, or cents for FIXED
  minOrder: number | null; // cents
  maxDiscount: number | null; // cents
};

export type CartTotals = {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  amountToFreeShipping: number;
  couponShortfall: number; // how much more to spend before the coupon applies
};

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
