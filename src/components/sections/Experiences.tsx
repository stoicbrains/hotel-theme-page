import { nearby, site } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function Experiences() {
  return (
    <section id="nearby" className="bg-sand py-section scroll-mt-header">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Nearby"
              title="Sacred places in Ujjain"
              intro="Ujjain is one of India's seven sacred cities. Ask our front desk for directions and timings."
            />
            <Reveal className="mt-10">
              <Button href={site.booking.whatsapp} external variant="outline">Ask on WhatsApp</Button>
            </Reveal>
          </div>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {nearby.map((e) => (
            <li key={e.n} className="border-t border-stone last:border-b">
              <Reveal className="grid grid-cols-[4rem_1fr] gap-6 py-10">
                <span className="eyebrow pt-3">{e.n}</span>
                <div>
                  <h3 className="text-display-sm">{e.title}</h3>
                  <p className="mt-4 max-w-[44ch]">{e.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
