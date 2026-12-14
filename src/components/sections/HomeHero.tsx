import { site } from "@/config/site";
import { PageHero } from "./PageHero";

export function HomeHero() {
  return (
    <PageHero
      height="full"
      eyebrow={`${site.name} · Ujjain`}
      title={site.tagline}
      image={site.images.hero}
      alt="Hotel Satyam Residency at dusk"
    />
  );
}
