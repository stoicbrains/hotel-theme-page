import { site } from "@/config/site";
import { HomeHero } from "@/components/sections/HomeHero";
import { Intro } from "@/components/sections/Intro";
import { Rooms } from "@/components/sections/Rooms";
import { Band } from "@/components/sections/Band";
import { Experiences } from "@/components/sections/Experiences";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { BookCTA } from "@/components/sections/BookCTA";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Intro />
      <Rooms />
      <Band
        image={site.images.band}
        alt="Pool facing the sea"
        quote="The tide sets the timetable here."
        cite="Saltwood House"
      />
      <Experiences />
      <Gallery />
      <Testimonials />
      <BookCTA />
    </>
  );
}
