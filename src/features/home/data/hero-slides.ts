export type HeroSlideData = {
  id: string;
  title: string;
  subtitle: string;
  image: { src: string; alt: string };
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

const ImageUrls = [
  {
    src: "v1786570881/banner-1_ron9ei.jpg",
    alt: "A smiling couple in casual, earth-toned everyday outfits",
  },
  {
    src: "v1786570881/banner-2_sneryq.jpg",
    alt: "A man wearing a layered overshirt and tee",
  },
  {
    src: "v1786570882/banner-3_ceuwom.jpg",
    alt: "A complete outfit of tee, chinos and clean sneakers",
  },
];

export const heroSlides: HeroSlideData[] = [
  {
    id: "everyday",
    title: "Everyday Looks. Made Effortless.",
    subtitle: "Practical pieces. Real comfort. For every part of your day.",
    image: {
      src: `https://res.cloudinary.com/dqylma6u3/image/upload/${ImageUrls[0].src}`,
      alt: ImageUrls[0].alt,
    },
    primaryCta: { label: "Shop Now", href: "/shop" },
    secondaryCta: { label: "New In", href: "/new-in" },
  },
  {
    id: "layering",
    title: "Layer Up. Keep It Easy.",
    subtitle: "Overshirts, hoodies and jackets that work with everything.",
    image: {
      src: `https://res.cloudinary.com/dqylma6u3/image/upload/${ImageUrls[1].src}`,
      alt: ImageUrls[1].alt,
    },
    primaryCta: { label: "Shop Jackets", href: "/shop/jackets" },
    secondaryCta: { label: "Styling Guides", href: "/guides" },
  },
  {
    id: "build",
    title: "Build Your Outfit. Make It Yours.",
    subtitle: "Mix and match tees, pants and sneakers into one complete look.",
    image: {
      src: `https://res.cloudinary.com/dqylma6u3/image/upload/${ImageUrls[2].src}`,
      alt: ImageUrls[2].alt,
    },
    primaryCta: { label: "Start Building", href: "/build-your-outfit" },
    secondaryCta: { label: "See Deals", href: "/deals" },
  },
];
