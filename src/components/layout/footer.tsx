import Link from "next/link";
import { Clock, Mail, Phone } from "lucide-react";

import { SocialLinks } from "@/components/shared/social-links";
import { assurances, footerNav, siteConfig } from "@/config/site-config";
import { NewsletterForm } from "@/features/newsletter/components/newsletter-form";

import { Container } from "./container";
import { Logo } from "../shared/logo";

const { contact, welcomeOffer } = siteConfig;

// Cached, so reading the date doesn't make the page dynamic
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="mt-16 bg-background [&_a]:text-primary-foreground/75 [&_a:hover]:text-primary-foreground *:transition-colors">
      {/* Newsletter band */}
      <div className="border-b border-primary-foreground/20">
        <Container className="grid gap-6 py-10 md:grid-cols-2 md:items-center md:gap-12">
          <div>
            <h2 className=" tabular-nums font-mono text-2xl sm:text-3xl">
              Get <span className="font-semibold">{welcomeOffer.discountPercent}% off</span> your first order
            </h2>
            <p className="mt-2 text-sm text-brand-foreground/70">
              Join the list for new arrivals, styling guides and exclusive offers.
            </p>
          </div>
          <NewsletterForm />
        </Container>
      </div>

      {/* Main */}
      <Container className="grid gap-10 py-12 lg:grid-cols-[1.3fr_2fr] lg:gap-16 bg-primary text-primary-foreground">
        {/* Brand + contact */}
        <div className="space-y-5">
          <div className="md:[&_svg]:size-48 w-fit">
            <Logo />
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-brand-foreground/70">
            {siteConfig.description}
          </p>

          <ul className="space-y-2 text-sm text-brand-foreground/80">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-gold">
                <Mail className="size-4" aria-hidden /> {contact.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                className="inline-flex items-center gap-2 hover:text-gold"
              >
                <Phone className="size-4" aria-hidden /> {contact.phone}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <Clock className="size-4" aria-hidden /> {contact.hours}
            </li>
          </ul>

          <SocialLinks />
        </div>

        {/* Link groups */}
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerNav.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-foreground/70 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>

      {/* Assurances */}
      <div className="border-t border-primary-foreground/20">
        <Container className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {assurances.map(({ title, description, icon: Icon }) => (
              <li key={title} className="flex items-center gap-2 text-xs text-brand-foreground/70">
                <Icon className="size-4 text-gold" aria-hidden />
                <span>
                  <span className="font-medium text-brand-foreground">{title}</span> · {description}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center gap-3 py-5 text-xs text-brand-foreground/60 sm:flex-row sm:justify-between">
          <p>
            &copy; <CopyrightYear /> {siteConfig.properName}. All rights reserved.
          </p>
          <ul className="flex gap-5">
            <li><Link href="/privacy" className="hover:text-gold">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-gold">Terms</Link></li>
            <li><Link href="/shipping-returns" className="hover:text-gold">Shipping & Returns</Link></li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}