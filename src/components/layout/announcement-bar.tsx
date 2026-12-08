"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

import { siteConfig } from "@/config/site-config";
import { Button } from "../ui/button";

const { announcement, contact, welcomeOffer } = siteConfig;

export function AnnouncementBar() {
  const [visible, setVisible] = useState<boolean>(announcement.enabled);

  useEffect(() => {
    try {
      if (localStorage.getItem(announcement.storageKey) === "1")
        setVisible(false);
    } catch {
      /* storage unavailable: keep the bar visible */
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(announcement.storageKey, "1");
    } catch {}
  };

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto grid h-11 w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 text-xs sm:px-6 lg:px-8">
        {/* Support phone */}
        <a
          href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
          className="hidden w-fit hover:underline md:block"
        >
          Support {contact.phone}
        </a>

        {/* Promo */}
        <p className="col-start-2 text-center md:col-start-2 text-pretty">
          Sign up and{" "}
          <strong className="font-semibold text-primary-foreground">
            GET {welcomeOffer.discountPercent}% OFF
          </strong>{" "}
          <span className="hidden min-[420px]:inline">for your first order</span>.
          <Link
            href={announcement.cta.href}
            className="font-medium underline underline-offset-2"
          >
            {announcement.cta.label}
          </Link>
        </p>

        {/* Close */}
        {announcement.dismissible && (
          <Button
            variant="destructive"
            size="icon-sm"
            onClick={dismiss}
            aria-label="Dismiss announcement"
            className="col-start-3 ml-auto rounded p-1 hover:bg-white/10"
          >
            <X className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
