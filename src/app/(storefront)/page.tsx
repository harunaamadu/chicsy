import { Container } from "@/components/layout/container";
import { BuildOutfitTeaser } from "@/features/home/components/build-outfit-teaser";
import { CategoryRail } from "@/features/home/components/category-rail";
import { HeroSection } from "@/features/home/components/hero-section";
import { NewArrivals } from "@/features/home/components/new-arrivals";
import { NewArrivalsSkeleton } from "@/features/home/components/new-arrivals-skeleton";
import { Suspense } from "react";

export default function Home() {
  return (
    <Container className="relative h-full flex-1 py-8 space-y-8 lg:space-y-12">
      <HeroSection />
      <CategoryRail />
      <BuildOutfitTeaser />
      <Suspense fallback={<NewArrivalsSkeleton />}>
        <NewArrivals />
      </Suspense>
    </Container>
  );
}
