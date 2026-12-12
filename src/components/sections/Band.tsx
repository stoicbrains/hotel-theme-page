import { ParallaxImage } from "@/components/motion/Parallax";
import { SplitReveal } from "@/components/motion/Reveal";

/** Full-bleed parallax image with a centred statement. */
export function Band({ image, alt, quote, cite }: { image: string; alt: string; quote: string; cite?: string }) {
  return (
    <ParallaxImage src={image} alt={alt} speed={0.18} className="h-[90svh] min-h-[560px]">
      <div className="absolute inset-0 bg-ink/35" />
      <div className="container-site relative flex h-full flex-col items-center justify-center text-center">
        <SplitReveal as="p" text={quote} className="max-w-[20ch] font-display text-display-md text-white" />
        {cite && <p className="eyebrow mt-8 text-white/75!">{cite}</p>}
      </div>
    </ParallaxImage>
  );
}
