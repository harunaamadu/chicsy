import Link from "next/link";
import { siteConfig } from "@/config/site-config";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      title={`${siteConfig.properName} home`}
      aria-label={`${siteConfig.properName} home`}
      className={className || "group/logo relative z-10 block transition-colors hover:text-primary"}
    >
      <svg
        viewBox="0 0 150 55"
        className="w-20 h-16 overflow-visible select-none"
        xmlns="http://w3.org/2000/svg"
      >
        <rect
          x="50%"
          y="50%"
          width="68"
          height="64"
          rx="16"
          transform="rotate(12 34 34) translate(-48 -28)"
          className="fill-primary/30 origin-[37.5px_35px] transition-transform duration-700 ease-out group-hover/logo:scale-105"
        />
        <foreignObject
          x="50%"
          y="50%"
          width="100"
          height="50"
          transform="translate(-60 -25)"
          className="overflow-visible"
        >
          <div className="w-full h-full flex items-center justify-start">
            <span className="font-heading text-6xl font-normal tracking-tight text-foreground transition-all duration-700 group-hover/logo:brightness-30">
              {siteConfig.properName}.
            </span>
          </div>
        </foreignObject>
      </svg>
    </Link>
  );
}
