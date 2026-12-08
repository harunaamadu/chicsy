import Link from "next/link";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  title: string;
  href?: string;
  linkLabel?: string;
  children?: ReactNode; // e.g. tabs, shown between the title and the link
};

export function SectionHeading({
  id,
  title,
  href,
  linkLabel = "View all",
  children,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <h2 id={id} className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>

      {/* Own row on phones, inline from sm up */}
      {children && (
        <div className="order-3 w-full sm:order-0 sm:w-auto sm:flex-1">
          {children}
        </div>
      )}

      {href && (
        <Link
          href={href}
          className="text-sm font-medium underline-offset-4 hover:underline"
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
