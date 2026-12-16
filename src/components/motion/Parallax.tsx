"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/motion";
import { useCalmMotion } from "@/lib/useCalmMotion";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  /** 0–0.3. Fraction of the frame the image travels. */
  speed?: number;
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
};

/**
 * Image that drifts inside a fixed frame as the frame crosses the viewport.
 * The image is pre-scaled so its edges never show.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  speed = 0.12,
  sizes = "100vw",
  priority,
  children,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalmMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-stone", className)}>
      <motion.div
        className={cn("absolute inset-0", reduce ? "drift" : "will-change-transform")}
        style={reduce ? undefined : { y, scale: 1 + speed * 2 }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={90} className="object-cover" />
      </motion.div>
      {children}
    </div>
  );
}

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** px travelled across the viewport pass. Negative = moves up faster. */
  offset?: number;
};

/** Moves any block vertically at a different rate than the page. */
export function Parallax({ children, className, offset = 80 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalmMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div ref={ref} className={cn(!reduce && "will-change-transform", className)} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}
