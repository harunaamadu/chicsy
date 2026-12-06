import { heroSlides } from "../data/hero-slides";
import { HeroCarousel } from "./hero-carousel";
import { HeroPerksCard } from "./hero-perks-card";

export function HeroSection() {
  return (
    <section
      aria-label="Featured"
      className="relative overflow-hidden rounded-2xl bg-[#eee8df] sm:rounded-3xl dark:bg-muted"
    >
      <HeroCarousel slides={heroSlides} />

      {/* Below the slides on mobile, floating bottom-right from md up */}
      <div className="relative z-10 p-4 pt-0 md:absolute md:bottom-6 md:right-6 md:p-0 lg:bottom-8 lg:right-8">
        <HeroPerksCard />
      </div>
    </section>
  );
}
