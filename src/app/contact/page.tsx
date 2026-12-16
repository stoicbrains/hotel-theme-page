import type { Metadata } from "next";
import { site } from "@/config/site";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Get in touch with ${site.name}.`,
};

const faqs = [
  { q: "What time is check-in and check-out?", a: "Check-in is from 11 AM and check-out is by 10 AM. Early check-in from 8 AM is available at an extra charge." },
  { q: "How do I get there?", a: "Reach Ujjain by train at Ujjain Junction, or fly into Indore and continue by road. Message us on WhatsApp for directions." },
  { q: "Are children welcome?", a: "Yes, families are welcome. Please check the room occupancy shown on your booking." },
  { q: "What is the cancellation policy?", a: "Terms depend on the booking channel you use and are shown before you confirm." },
];

const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(site.location)}`;

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="Write, call, or just turn up" image={site.images.contactHero} portrait alt="Hotel Satyam Residency entrance at night" />

      <section className="py-section">
        <div className="container-site grid gap-20 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Reveal className="space-y-12">
              <div>
                <p className="eyebrow">Reservations</p>
                <a href={`tel:${site.booking.phone.replace(/\s/g, "")}`} className="mt-4 block font-display text-display-sm text-ink link-underline w-fit">
                  {site.booking.phone}
                </a>
              </div>
              <div>
                <p className="eyebrow">Address</p>
                <p className="mt-4 text-ink">{site.location}</p>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-eyebrow uppercase text-ink link-underline">
                  Open in Maps ↗
                </a>
              </div>
              <div className="flex flex-col items-start gap-3">
                <Button href={site.booking.whatsapp} external variant="outline">WhatsApp us</Button>
              </div>
            </Reveal>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <SectionHeading eyebrow="Enquiries" title="Message us on WhatsApp" />
            <Reveal className="mt-14">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-sand py-section">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Good to know" title="Questions" />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <Reveal key={f.q}>
                <details className="group border-t border-stone py-8 last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-display-sm text-ink">
                    {f.q}
                    <span aria-hidden className="text-2xl transition-transform duration-(--duration-base) group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-5 max-w-copy">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
