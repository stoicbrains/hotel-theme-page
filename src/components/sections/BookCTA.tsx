import { site } from "@/config/site";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { BookingBar } from "./BookingBar";

/** Closing conversion block: search + every booking channel. */
export function BookCTA({ title = "Come and stay a while" }: { title?: string }) {
  return (
    <section id="book" className="bg-sand py-section scroll-mt-header">
      <div className="container-site">
        <div className="flex flex-col items-center text-center">
          <Reveal><p className="eyebrow">Reservations</p></Reveal>
          <SplitReveal text={title} className="mt-6 max-w-[14ch] text-display-md" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-copy text-lead">
              Book direct for the best rate, a welcome bottle and free airport transfers.
            </p>
          </Reveal>
        </div>
        <Reveal className="mt-14">
          <BookingBar className="border border-stone" />
        </Reveal>
        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {site.booking.channels.map((c, i) => (
            <Button key={c.label} href={c.href} external variant={i === 0 ? "solid" : "outline"}>
              {c.label}
            </Button>
          ))}
        </Reveal>
        <Reveal className="mt-8 text-center text-sm">
          Prefer to talk?{" "}
          <a className="text-ink link-underline" href={`tel:${site.booking.phone.replace(/\s/g, "")}`}>{site.booking.phone}</a>
          {" · "}
          <a className="text-ink link-underline" href={site.booking.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </Reveal>
      </div>
    </section>
  );
}
