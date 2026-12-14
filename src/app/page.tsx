import { site } from "@/config/site";
import { HomeHero } from "@/components/sections/HomeHero";
import { Intro } from "@/components/sections/Intro";
import { Rooms } from "@/components/sections/Rooms";
import { Band } from "@/components/sections/Band";
import { Experiences } from "@/components/sections/Experiences";
import { Gallery } from "@/components/sections/Gallery";
import { BookCTA } from "@/components/sections/BookCTA";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Intro />
      <Rooms />
      <Band
        image={site.images.band}
        alt="Double room with maroon bedding"
        quote="A peaceful stay in a sacred city."
        cite="Hotel Satyam Residency"
      />
      <Experiences />
      <Gallery />
      <BookCTA />
    </>
  );
}
