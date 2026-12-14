import { rooms } from "@/config/site";
import { RoomGallery } from "./RoomGallery";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Rooms() {
  return (
    <section id="rooms" className="py-section scroll-mt-header">
      <div className="container-site">
        <SectionHeading
          eyebrow="Rooms & suites"
          title="Comfortable rooms for every stay"
          intro="Pick a room and complete your booking on our booking partner's page."
        />

        <ul className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-3 lg:gap-x-12">
          {rooms.map((room) => (
            <li key={room.slug} className="flex flex-col">
              <RoomGallery images={room.images} alt={room.name} className="aspect-[4/3]" />
              <Reveal className="mt-8 flex flex-1 flex-col">
                <div className="border-b border-line pb-5">
                  <h3 className="text-display-sm">{room.name}</h3>
                </div>
                <p className="mt-5 max-w-[46ch] flex-1">{room.summary}</p>
                <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 text-sm">
                  <div><dt className="eyebrow">Size</dt><dd className="mt-2 text-ink">{room.size}</dd></div>
                  <div><dt className="eyebrow">Guests</dt><dd className="mt-2 text-ink">Up to {room.guests}</dd></div>
                  <div><dt className="eyebrow">Bed</dt><dd className="mt-2 text-ink">{room.bed}</dd></div>
                </dl>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
