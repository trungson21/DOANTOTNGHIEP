import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/layout/hero-section";
import { FeaturedCollection } from "@/components/layout/featured-collection";
import { BrandPhilosophy } from "@/components/layout/brand-philosophy";
import { InstagramFeed } from "@/components/layout/instagram-feed";

export const Route = createFileRoute("/_shop/")({
  component: HomePage
});

function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Featured Products */}
      <FeaturedCollection />

      {/* Brand Story */}
      <BrandPhilosophy />

      {/* Gallery / Instagram */}
      <InstagramFeed />
    </>
  );
}
