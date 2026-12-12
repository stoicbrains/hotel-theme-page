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

const stats = [
  { value: "1962", label: "Family home built" },
  { value: "11", label: "Rooms and suites" },
  { value: "40 km", label: "Furthest our food travels" },
  { value: "4.9", label: "Average guest rating" },
];

const values = [
  { title: "Small on purpose", body: "Eleven rooms means we know your name by the second morning, and you never queue for anything." },
  { title: "Made by hand", body: "Local carpenters, potters and weavers made most of what you will touch here." },
  { title: "Light on the land", body: "Solar hot water, rainwater harvesting and a kitchen garden that feeds the menu." },
];

const team = [
  { name: "Leela Menon", role: "Host & owner" },
  { name: "Arjun Nair", role: "Head chef" },
  { name: "Sara Thomas", role: "Guest experience" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Three generations, one house" image={site.images.aboutHero} alt="The house" />

      <section className="py-section">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ParallaxImage src={site.images.aboutStory} alt="Inside the house" speed={0.12} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[3/4]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-24">
            <Reveal><p className="eyebrow">Our story</p></Reveal>
            <SplitReveal text="It started as a summer house." className="mt-6 text-display-md" />
            <Reveal delay={0.1} className="mt-10 space-y-6 max-w-copy">
              <p className="text-lead">
                Our grandparents built Saltwood in 1962 as a place to spend the monsoon. For fifty years it filled up
                every summer with cousins, friends and whoever else turned up.
              </p>
              <p>
                In 2019 we restored it slowly, room by room, keeping the original teak, the red-oxide floors and the
                deep verandas. We opened the doors to guests because a house this good should not sit empty.
              </p>
              <p>
                We still run it the way the family did: breakfast when you wake, dinner at one long table, and nobody
                in a hurry.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="border-line py-14 pl-6 odd:pl-0 even:border-l lg:border-l lg:pl-8 lg:odd:pl-8 lg:first:border-l-0 lg:first:pl-0">
              <dt className="eyebrow">{s.label}</dt>
              <dd className="mt-4 font-display text-display-md text-ink">{s.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="py-section">
        <div className="container-site">
          <SectionHeading eyebrow="What we believe" title="A few things we hold on to" />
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

      <Band image={site.images.aboutBand} alt="Pool at the house" quote="Nothing loud, nothing hurried." />

      <section className="py-section">
        <div className="container-site">
          <SectionHeading eyebrow="The people" title="Who will look after you" />
          <ul className="mt-20 grid gap-10 sm:grid-cols-3">
            {team.map((p, i) => (
              <li key={p.name}>
                <Reveal delay={i * 0.1}>
                  <div className="aspect-[4/5] bg-sand flex items-end p-6">
                    <span className="font-display text-display-md text-stone">{p.name.split(" ").map((w) => w[0]).join("")}</span>
                  </div>
                  <p className="mt-6 font-display text-display-sm text-ink">{p.name}</p>
                  <p className="eyebrow mt-2">{p.role}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BookCTA title="Stay with us" />
    </>
  );
}
