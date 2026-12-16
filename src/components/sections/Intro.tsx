import { site } from "@/config/site";
import { Parallax, ParallaxImage } from "@/components/motion/Parallax";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function Intro() {
  return (
    <section className="py-section">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pt-20">
          <Reveal><p className="eyebrow">The hotel</p></Reveal>
          <SplitReveal
            text="A peaceful stay in a sacred city."
            className="mt-6 text-display-md"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 text-lead max-w-copy">{site.description}</p>
            <p className="mt-6 max-w-copy">
              Clean, comfortable rooms and friendly service for pilgrims, families and business travellers visiting Ujjain.
            </p>
            <div className="mt-10">
              <Button href="/about" variant="text">Our story →</Button>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <ParallaxImage src={site.images.intro} alt="Hotel Satyam Residency at night" speed={0.04} sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[3/4]" />
          <Parallax offset={120} className="absolute -bottom-16 -left-8 hidden w-[30%] sm:block lg:-left-24 lg:w-[34%]">
            <ParallaxImage src={site.images.introDetail} alt="Bedroom detail" speed={0.08} sizes="20vw" className="aspect-[3/4] border-8 border-paper" />
          </Parallax>
        </div>
      </div>
    </section>
  );
}
