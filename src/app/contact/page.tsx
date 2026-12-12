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
  { q: "What time is check-in and check-out?", a: "Check-in from 2 pm, check-out by 11 am. Ask and we will stretch either when the house allows." },
  { q: "How do I get there?", a: "45 minutes from Kochi airport. Book direct and the transfer is on us." },
  { q: "Are children and pets welcome?", a: "Children of all ages, yes. Well-behaved dogs in the Garden Room and Family House." },
  { q: "What is the cancellation policy?", a: "Free cancellation up to 14 days before arrival on direct bookings. Partner sites set their own terms." },
];

const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(site.location)}`;

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="Write, call, or just turn up" image={site.images.contactHero} alt="The house entrance" />

      <section className="py-section">
        <div className="container-site grid gap-20 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Reveal className="space-y-12">
              <div>
                <p className="eyebrow">Reservations</p>
                <a href={`tel:${site.booking.phone.replace(/\s/g, "")}`} className="mt-4 block font-display text-display-sm text-ink link-underline w-fit">
                  {site.booking.phone}
                </a>
                <a href={`mailto:${site.booking.email}`} className="mt-2 block text-ink link-underline w-fit">
                  {site.booking.email}
                </a>
              </div>
              <div>
                <p className="eyebrow">Address</p>
                <p className="mt-4 text-ink">{site.location}</p>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-eyebrow uppercase text-ink link-underline">
                  Open in Maps ↗
                </a>
              </div>
              <div>
                <p className="eyebrow">Front desk</p>
                <p className="mt-4">Every day, 7 am – 11 pm IST</p>
              </div>
              <div className="flex flex-col items-start gap-3">
                <Button href={site.booking.engineUrl} external>Book a stay</Button>
                <Button href={site.booking.whatsapp} external variant="outline">WhatsApp us</Button>
              </div>
            </Reveal>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <SectionHeading eyebrow="Enquiries" title="Send us a note" />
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
