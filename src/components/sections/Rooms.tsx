import { rooms, formatINR, site } from "@/config/site";
import { ParallaxImage } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/motion";

export function Rooms() {
  return (
    <section id="rooms" className="py-section scroll-mt-header">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Rooms & suites"
            title="Eleven rooms, no two alike"
            intro="Every room opens to the garden or the sea. Rates include breakfast, the morning swim and a late checkout when we can."
          />
          <Reveal>
            <Button href={site.booking.engineUrl} external variant="outline">
              See all rates
            </Button>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-x-10 gap-y-24 md:grid-cols-2">
          {rooms.map((room, i) => (
            <li key={room.slug} className={cn(i % 2 === 1 && "md:mt-40")}>
              <ParallaxImage
                src={room.image}
                alt={room.name}
                speed={0.1}
                sizes="(min-width: 768px) 45vw, 100vw"
                className="aspect-[4/5]"
              />
              <Reveal className="mt-8">
                <div className="flex items-baseline justify-between gap-6 border-b border-line pb-5">
                  <h3 className="text-display-sm">{room.name}</h3>
                  <p className="eyebrow whitespace-nowrap">from {formatINR(room.priceFrom)} / night</p>
                </div>
                <p className="mt-5 max-w-[46ch]">{room.summary}</p>
                <dl className="mt-6 flex gap-10 text-sm">
                  <div><dt className="eyebrow">Size</dt><dd className="mt-2 text-ink">{room.size}</dd></div>
                  <div><dt className="eyebrow">Guests</dt><dd className="mt-2 text-ink">Up to {room.guests}</dd></div>
                  <div><dt className="eyebrow">Bed</dt><dd className="mt-2 text-ink">{room.bed}</dd></div>
                </dl>
                <div className="mt-8">
                  <Button href={room.bookingUrl} external>
                    Book {room.name}
                  </Button>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
