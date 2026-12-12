import { site } from "@/config/site";
import { PageHero } from "./PageHero";
import { BookingBar } from "./BookingBar";

export function HomeHero() {
  return (
    <>
      <PageHero
        height="full"
        eyebrow={`${site.name} · Est. 1962`}
        title={site.tagline}
        image={site.images.hero}
        alt="Saltwood House at dusk"
      />
      <div className="container-site relative z-10 -mt-12">
        <BookingBar className="shadow-[0_30px_60px_-30px_rgb(28_27_25/0.35)]" />
      </div>
    </>
  );
}
