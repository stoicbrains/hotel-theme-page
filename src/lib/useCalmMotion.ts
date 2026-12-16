"use client";

import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

const QUERY = "(pointer: coarse), (max-width: 1023px)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * True when scroll-linked parallax should be off: reduced-motion users, touch
 * devices and small screens. On phones the browser scrolls on its own thread,
 * so JS-driven transforms trail the scroll by a frame and look jittery.
 * Server and first client render return false, then it settles after hydration.
 */
export function useCalmMotion() {
  const reduce = useReducedMotion();
  const small = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  return Boolean(reduce) || small;
}
