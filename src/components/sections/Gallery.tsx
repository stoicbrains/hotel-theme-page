import { site } from "@/config/site";
import { Parallax, ParallaxImage } from "@/components/motion/Parallax";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Three columns drifting at different speeds. */
export function Gallery() {
  const g = site.images.gallery;
  const cols = [
    { offset: 60, items: [g[0], g[3]], ratios: ["aspect-[3/4]", "aspect-square"] },
    { offset: -100, items: [g[1], g[4]], ratios: ["aspect-square", "aspect-[3/4]"] },
    { offset: 140, items: [g[2], g[5]], ratios: ["aspect-[3/4]", "aspect-[4/5]"] },
  ];
  return (
    <section className="overflow-hidden py-section">
      <div className="container-site">
        <SectionHeading eyebrow="Gallery" title="Light, linen and the long view" align="center" className="mx-auto" />
        <div className="mt-24 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8">
          {cols.map((col, i) => (
            <Parallax key={i} offset={col.offset} className={i === 2 ? "hidden md:block" : undefined}>
              <div className="flex flex-col gap-4 md:gap-8">
                {col.items.map((src, j) => (
                  <ParallaxImage key={src} src={src} alt="" speed={0.08} sizes="33vw" className={col.ratios[j]} />
                ))}
              </div>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}
