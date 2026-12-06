import { Container } from "@/components/layout/container";
import { HeroSection } from "@/features/home/components/hero-section";

export default function Home() {
  return (
    <Container className="relative h-full flex-1 py-8">
      <HeroSection />
    </Container>
  );
}
