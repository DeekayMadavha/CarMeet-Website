import { HeroSection } from "../hero-section";
import { FeaturedEvents } from "../featured-events";
import { CarShowcase } from "../car-showcase";
import { SocialFeed } from "../social-feed";
import { MapSection } from "../map-section";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedEvents />
      <CarShowcase />
      <SocialFeed />
      <MapSection />
    </>
  );
}