"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { SplitReveal } from "@/components/motion/Reveal";
import { ease } from "@/lib/motion";

type Props = {
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
  height?: "full" | "tall";
  children?: ReactNode;
};

/** Full-bleed hero: image sinks slower than the page, copy lifts and fades. */
export function PageHero({ eyebrow, title, image, alt, height = "tall", children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden bg-ink ${height === "full" ? "h-svh min-h-[640px]" : "h-[78svh] min-h-[520px]"}`}
    >
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imageY, scale: imageScale }}>
        <Image src={image} alt={alt} fill priority quality={90} sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-b from-ink/40 via-ink/10 to-ink/60" />

      <motion.div
        className="container-site relative flex h-full flex-col justify-end pb-16 text-white"
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <motion.p
          className="eyebrow text-white/80!"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: ease.outExpo, delay: 0.2 }}
        >
          {eyebrow}
        </motion.p>
        <SplitReveal
          as="h1"
          immediate
          delay={0.3}
          text={title}
          className="mt-6 max-w-[14ch] text-display-xl text-white!"
        />
        {children}
      </motion.div>
    </section>
  );
}
