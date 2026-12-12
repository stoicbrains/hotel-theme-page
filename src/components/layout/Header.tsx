"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { cn, ease } from "@/lib/motion";

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 60);
    setHidden(y > 400 && y > prev);
  });

  // Freeze smooth scroll behind the mobile menu.
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  const light = !solid && !open; // white text over hero imagery

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-(--duration-base) ease-out-expo",
          solid && !open ? "bg-paper/90 backdrop-blur-md border-b border-line" : "bg-transparent",
          light ? "text-white" : "text-ink",
        )}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: ease.outExpo }}
      >
        <div className="container-site flex h-header items-center justify-between">
          <Link href="/" onClick={() => setOpen(false)} className="relative z-50 font-display text-2xl tracking-wide">
            {site.name}
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {site.nav.map((item) => {
                const active = item.href === pathname;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn("text-eyebrow uppercase link-underline", active && "bg-size-[100%_1px]")}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={site.booking.engineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "hidden sm:inline-flex border px-5 py-3 text-eyebrow uppercase transition-colors duration-(--duration-base)",
                light ? "border-white/70 hover:bg-white hover:text-ink" : "border-ink hover:bg-ink hover:text-paper",
              )}
            >
              Book a stay
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="lg:hidden flex h-10 w-10 flex-col items-center justify-center gap-1.5"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span className={cn("h-px w-6 bg-current transition-transform", open && "translate-y-[3.5px] rotate-45")} />
              <span className={cn("h-px w-6 bg-current transition-transform", open && "-translate-y-[3.5px] -rotate-45")} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-paper px-gutter pt-[calc(var(--spacing-header)+2rem)] pb-10"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: ease.inOutQuart }}
          >
            <ul className="flex flex-col gap-2">
              {site.nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.8, ease: ease.outExpo }}
                >
                  <Link href={item.href} onClick={() => setOpen(false)} className="font-display text-display-md text-ink">
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-col gap-4">
              <a href={site.booking.engineUrl} target="_blank" rel="noopener noreferrer" className="bg-ink py-4 text-center text-eyebrow uppercase text-paper">
                Book a stay ↗
              </a>
              <p className="eyebrow">{site.booking.phone} · {site.booking.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
