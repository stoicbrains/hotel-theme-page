import type { Metadata } from "next";
import { site } from "@/config/site";
import { PageHero } from "@/components/sections/PageHero";
import { Band } from "@/components/sections/Band";
import { BookCTA } from "@/components/sections/BookCTA";
import { ParallaxImage } from "@/components/motion/Parallax";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About us",
  description: `The story of ${site.name}.`,
};

const values = [
  { title: "Clean, comfortable rooms", body: "Simple rooms kept spotless, so you can rest well between darshan and sightseeing." },
  { title: "Warm, helpful service", body: "Our team can point you to temples, ghats and timings so your visit goes smoothly." },
  { title: "Loved by guests", body: "Ranked among the top 10 hotels in Ujjain on Booking.com." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Welcome to Satyam Residency" image={site.images.aboutHero} alt="A guest room at Hotel Satyam Residency" />

      <section className="py-section">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ParallaxImage src={site.images.aboutStory} alt="A room at Hotel Satyam Residency" speed={0.12} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[3/4]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-24">
            <Reveal><p className="eyebrow">About the hotel</p></Reveal>
            <SplitReveal text="A restful base for your visit to Ujjain." className="mt-6 text-display-md" />
            <Reveal delay={0.1} className="mt-10 space-y-6 max-w-copy">
              <p className="text-lead">
                Hotel Satyam Residency welcomes pilgrims, families and travellers visiting Ujjain, one of India&apos;s
                seven sacred cities and home to the Mahakaleshwar Jyotirlinga.
              </p>
              <p>
                We keep things simple: clean rooms, a warm welcome and the help you need to plan your day. Our guests
                have ranked us among the top 10 hotels in Ujjain on Booking.com.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="container-site">
          <SectionHeading eyebrow="Our promise" title="What you can expect" />
          <ul className="mt-20 grid gap-14 md:grid-cols-3 md:gap-10">
            {values.map((v, i) => (
              <li key={v.title} className="border-t border-ink pt-8">
                <Reveal delay={i * 0.1}>
                  <h3 className="text-display-sm">{v.title}</h3>
                  <p className="mt-5">{v.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Band image={site.images.aboutBand} alt="Single room with a blue padded headboard" quote="Rest well. Wake up to a sacred city." />

      <BookCTA title="Stay with us" />
    </>
  );
}
