import { testimonials } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";

export function Testimonials() {
  return (
    <section className="border-t border-line py-section">
      <div className="container-site">
        <Reveal><p className="eyebrow">Kind words</p></Reveal>
        <ul className="mt-14 grid gap-14 md:grid-cols-3 md:gap-10">
          {testimonials.map((t, i) => (
            <li key={t.name}>
              <Reveal delay={i * 0.1}>
                <blockquote className="font-display text-display-sm text-ink">“{t.quote}”</blockquote>
                <p className="mt-8 text-sm text-ink">{t.name}</p>
                <p className="eyebrow mt-2">{t.source}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
