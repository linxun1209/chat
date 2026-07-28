import { HeroSection } from "@/components/landing/HeroSection";
import { FeatureCards } from "@/components/landing/FeatureCards";
import { SiteFooter } from "@/components/landing/SiteFooter";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeatureCards />
      <SiteFooter />
    </main>
  );
}
