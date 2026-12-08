import {
  CreditCard,
  Heart,
  House,
  LayoutGrid,
  RotateCcw,
  ShieldCheck,
  Star,
  Tag,
  Truck,
  User,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type NavItem = {
  label: string;
  href: string;
  icon?: LucideIcon;
  children?: NavItem[];
};

export type Perk = {
  title: string;
  description: string;
  icon: LucideIcon;
};

/* -------------------------------------------------------------------------- */
/*  Site config                                                               */
/* -------------------------------------------------------------------------- */

export const siteConfig = {
  /* Brand ------------------------------------------------------------------ */
  name: "chicsy",
  properName: "Chicsy",
  initials: "C",
  tagline: "Everyday Looks. Made Effortless.",
  description:
    "Practical pieces. Real comfort. Shop everyday fashion for men and women, from tees and denim to jackets, shoes and accessories.",
  keywords: [
    "Chicsy",
    "everyday fashion",
    "men's clothing",
    "women's clothing",
    "casual wear",
    "denim",
    "hoodies",
    "sneakers",
  ],

  /* URLs ------------------------------------------------------------------- */
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ogImage: "/images/og.png",
  logo: {
    light: "/images/logo.svg",
    dark: "/images/logo-dark.svg",
    mark: "/images/logo-mark.svg",
  },

  /* SEO / locale ----------------------------------------------------------- */
  locale: "en_US",
  language: "en",
  themeColor: "#ffffff",
  creator: "Chicsy",

  /* Contact ---------------------------------------------------------------- */
  contact: {
    email: "support@chicsy.com",
    phone: "+1 (406) 555-0120",
    hours: "Mon-Fri, 9:00 AM - 6:00 PM",
    address: {
      line1: "123 Fashion Street",
      city: "Your City",
      country: "Your Country",
    },
  },

  /* Social ----------------------------------------------------------------- */
  social: {
    instagram: "https://instagram.com/chicsy",
    facebook: "https://facebook.com/chicsy",
    pinterest: "https://pinterest.com/chicsy",
    tiktok: "https://tiktok.com/@chicsy",
    x: "https://x.com/chicsy",
  },

  /* Commerce --------------------------------------------------------------- */
  commerce: {
    currency: "USD",
    currencySymbol: "$",
    currencyLocale: "en-US",
    freeShippingThreshold: 50, // "Free shipping on orders $50+"
    returnWindowDays: 30, // "30-day returns"
    standardShippingFee: 5,
    maxQuantityPerItem: 10,
    lowStockThreshold: 5,
    productsPerPage: 12,
  },

  /* Announcement bar ------------------------------------------------------- */
  announcement: {
    enabled: true,
    message: "Sign up and get 25% off your first order.",
    cta: { label: "Sign up now", href: "/sign-up" },
    dismissible: true,
    storageKey: "chicsy-announcement-dismissed",
  },

  /* Newsletter / welcome offer -------------------------------------------- */
  welcomeOffer: {
    discountPercent: 25,
    couponCode: "WELCOME25",
  },
} as const;

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                */
/* -------------------------------------------------------------------------- */

/** Desktop header navigation */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "New In", href: "/new-in" },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "T-Shirts", href: "/shop/t-shirts" },
      { label: "Shirts", href: "/shop/shirts" },
      { label: "Pants", href: "/shop/pants" },
      { label: "Denim", href: "/shop/denim" },
      { label: "Hoodies", href: "/shop/hoodies" },
      { label: "Jackets", href: "/shop/jackets" },
      { label: "Accessories", href: "/shop/accessories" },
      { label: "Shoes", href: "/shop/shoes" },
    ],
  },
  { label: "Women", href: "/shop?gender=women" },
  { label: "Men", href: "/shop?gender=men" },
  { label: "Build Your Outfit", href: "/build-your-outfit" },
  { label: "Guides", href: "/guides" },
  { label: "Deals", href: "/deals" },
];

/** Mobile bottom tab bar */
export const mobileBottomNav: NavItem[] = [
  { label: "Home", href: "/", icon: House },
  { label: "Categories", href: "/shop", icon: LayoutGrid },
  { label: "Deals", href: "/deals", icon: Tag },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "Account", href: "/account", icon: User },
];

const EASE = [0.16, 1, 0.3, 1]; // cubic-bezier easing for motion

import { cloudinaryUrl } from "@/lib/cloudinary";
// https://res.cloudinary.com/dqylma6u3/image/upload/v1796591202/download_ndhc0q.jpg
const categoryData = [
  { label: "T-Shirts", slug: "t-shirts", path: "v1796591202/download_akbbmt.jpg" },
  { label: "Shirts", slug: "shirts", path: "v1796590566/download_ewxddj.jpg" },
  { label: "Pants", slug: "pants", path: "v1796590632/download_tfbnu1.jpg" },
  { label: "Denim", slug: "denim", path: "v1796590678/download_rwpcxk.jpg" },
  { label: "Hoodies", slug: "hoodies", path: "v1796590802/download_m1purz.jpg" },
  { label: "Jackets", slug: "jackets", path: "v1796591202/download_ndhc0q.jpg" },
  { label: "Accessories", slug: "accessories", path: "v1796590810/download_shyx9e.jpg" },
  { label: "Shoes", slug: "shoes", path: "v1796590872/download_eti9lm.jpg" },
] as const;

/** Category rail on the home page */
export const categories = categoryData.map(({ label, slug, path }) => ({
  label,
  slug,
  image: cloudinaryUrl(path),
}));


/** Footer link groups */
export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "New In", href: "/new-in" },
      { label: "Men", href: "/shop?gender=men" },
      { label: "Women", href: "/shop?gender=women" },
      { label: "Deals", href: "/deals" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Shipping & Returns", href: "/shipping-returns" },
      { label: "Size Guide", href: "/size-guide" },
      { label: "Policies", href: "/policies" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Styling Guides", href: "/guides" },
      { label: "Build Your Outfit", href: "/build-your-outfit" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "My Account", href: "/account" },
      { label: "Orders", href: "/account/orders" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Admin", href: "/admin/dashboard" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Perks and trust badges                                                    */
/* -------------------------------------------------------------------------- */

/** Hero perks card */
export const heroPerks: Perk[] = [
  {
    title: "Free Shipping",
    description: `on orders $${siteConfig.commerce.freeShippingThreshold}+`,
    icon: Truck,
  },
  {
    title: "Easy Returns",
    description: `${siteConfig.commerce.returnWindowDays}-day returns`,
    icon: RotateCcw,
  },
];

/** "Customer Favorites" trust row */
export const trustBadges: Perk[] = [
  { title: "Great Quality", description: "Loved by thousands", icon: Star },
  { title: "Everyday Comfort", description: "Designed for real life", icon: Heart },
  { title: "Easy Returns", description: "No hassle, ever", icon: RotateCcw },
  { title: "Secure Checkout", description: "Shop with confidence", icon: ShieldCheck },
];

/** Footer payment / assurance strip */
export const assurances: Perk[] = [
  { title: "Secure Payments", description: "Encrypted and protected", icon: CreditCard },
  { title: "Fast Delivery", description: "Tracked shipping", icon: Truck },
];

/* -------------------------------------------------------------------------- */
/*  Product page options                                                      */
/* -------------------------------------------------------------------------- */

export const productSizes = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"] as const;

export const genders = [
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
  { label: "Unisex", value: "unisex" },
] as const;

export const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
] as const;

/* -------------------------------------------------------------------------- */
/*  Helper types                                                              */
/* -------------------------------------------------------------------------- */

export type SiteConfig = typeof siteConfig;
export type ProductSize = (typeof productSizes)[number];
export type Gender = (typeof genders)[number]["value"];
export type SortOption = (typeof sortOptions)[number]["value"];