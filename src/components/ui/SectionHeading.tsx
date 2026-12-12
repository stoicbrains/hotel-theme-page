import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/motion";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, intro, className, align = "left" }: Props) {
  return (
    <div className={cn("flex flex-col gap-6", align === "center" && "items-center text-center", className)}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <SplitReveal text={title} className="text-display-md max-w-[16ch]" />
      {intro && (
        <Reveal delay={0.15}>
          <p className="text-lead max-w-copy">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
