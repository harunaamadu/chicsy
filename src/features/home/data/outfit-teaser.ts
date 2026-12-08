import { cloudinaryUrl } from "@/lib/cloudinary";

export type OutfitTeaserItem = {
  id: string;
  name: string;
  slug: string;
  price: number; // cents
  image: string;
};

const outfitTeaserItemImages = {
  tee: cloudinaryUrl("v1796595729/download_c9gntb.jpg"),
  pants: cloudinaryUrl("v1796595741/download_k06crr.jpg"),
  overshirt: cloudinaryUrl("v1796595734/download_mrbyhh.jpg"),
  sneakers: cloudinaryUrl("v1796595746/download_z1rxse.jpg"),
};

export const outfitTeaserItems: OutfitTeaserItem[] = [
  {
    id: "tee",
    name: "Essential Tee",
    slug: "essential-tee",
    price: 1999,
    image: outfitTeaserItemImages.tee,
  },
  {
    id: "pants",
    name: "Chino Pants",
    slug: "chino-pants",
    price: 3999,
    image: outfitTeaserItemImages.pants,
  },
  {
    id: "overshirt",
    name: "Overshirt",
    slug: "overshirt",
    price: 4999,
    image: outfitTeaserItemImages.overshirt,
  },
  {
    id: "sneakers",
    name: "Clean Sneakers",
    slug: "clean-sneakers",
    price: 6999,
    image: outfitTeaserItemImages.sneakers,
  },
];

export const outfitTeaserLook = {
  name: "Your Look",
  image: cloudinaryUrl(
    "v1796596213/download_kwqjna.jpg",
    "c_fill,g_auto,w_500,h_620,f_auto,q_auto",
  ),
  alt: "A man wearing the complete outfit: green tee, beige overshirt, chinos and white sneakers",
};
