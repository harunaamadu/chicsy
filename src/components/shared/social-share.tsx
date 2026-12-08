import Link from "next/link";
import {
  FaFacebook,
  FaLinkedin,
  FaPinterest,
  FaXTwitter,
} from "react-icons/fa6";

type Props = { url: string; title: string };

export function SocialShare({ url, title }: Props) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const links = [
    {
      label: "Facebook",
      Icon: FaFacebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    },
    {
      label: "Pinterest",
      Icon: FaPinterest,
      href: `https://pinterest.com/pin/create/button/?url=${u}&description=${t}`,
    },
    {
      label: "LinkedIn",
      Icon: FaLinkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    },
    {
      label: "X",
      Icon: FaXTwitter,
      href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`,
    },
  ];

  return (
    <ul className="flex items-center gap-3">
      {links.map(({ label, Icon, href }) => (
        <li key={label}>
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${label}`}
            className="text-foreground transition-colors hover:text-primary"
          >
            <Icon className="size-4.5" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
