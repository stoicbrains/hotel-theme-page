"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/motion";

type Props = { images: readonly string[]; alt: string; sizes?: string; className?: string };

const Chevron = ({ dir }: { dir: "left" | "right" }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Room photo carousel with chevron arrows. Arrows and dots show only when there is more than one image. */
export function RoomGallery({ images, alt, sizes = "(min-width: 768px) 30vw, 100vw", className }: Props) {
  const [i, setI] = useState(0);
  const n = images.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const btn =
    "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center bg-paper/90 text-ink transition-colors hover:bg-paper focus-visible:outline-2";

  return (
    <div
      className={cn("relative overflow-hidden bg-stone", className)}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${alt} photos`}
      onKeyDown={(e) => {
        if (n < 2) return;
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      {images.map((src, k) => (
        <Image
          key={src}
          src={src}
          alt={`${alt}, photo ${k + 1} of ${n}`}
          fill
          quality={90}
          sizes={sizes}
          className={cn("object-cover transition-opacity duration-(--duration-base)", k === i ? "opacity-100" : "opacity-0")}
          aria-hidden={k !== i}
        />
      ))}
      {n > 1 && (
        <>
          <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={cn(btn, "left-4")}>
            <Chevron dir="left" />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => go(1)} className={cn(btn, "right-4")}>
            <Chevron dir="right" />
          </button>
          <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-1.5">
            {images.map((_, k) => (
              <span key={k} className={cn("h-1 w-4 transition-colors", k === i ? "bg-paper" : "bg-paper/40")} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
