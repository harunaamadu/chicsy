import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTiktok,
  FaXTwitter,
} from "react-icons/fa6";

import { siteConfig } from "@/config/site-config";

const icons: Record<
  keyof typeof siteConfig.social,
  { label: string; Icon: IconType }
> = {
  instagram: { label: "Instagram", Icon: FaInstagram },
  facebook: { label: "Facebook", Icon: FaFacebookF },
  pinterest: { label: "Pinterest", Icon: FaPinterestP },
  tiktok: { label: "TikTok", Icon: FaTiktok },
  x: { label: "X (Twitter)", Icon: FaXTwitter },
};

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={className ?? "flex items-center gap-2"}>
      {(
        Object.keys(siteConfig.social) as (keyof typeof siteConfig.social)[]
      ).map((key) => {
        const { label, Icon } = icons[key];
        return (
          <li key={key}>
            <a
              href={siteConfig.social[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.properName} on ${label}`}
              className="grid size-9 place-items-center rounded-full bg-white/30 supports-backdrop-filter:backdrop-blur transition-colors duration-500 hover:bg-background hover:text-foreground"
            >
              <Icon className="size-4" aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
