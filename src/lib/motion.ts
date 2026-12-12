/**
 * Motion tokens mirrored from globals.css (@theme --ease-*, --duration-*)
 * so JS animations and CSS transitions share one rhythm.
 */
export const ease = {
  outExpo: [0.16, 1, 0.3, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
} as const;

export const duration = {
  fast: 0.2,
  base: 0.5,
  slow: 1.2,
} as const;

export const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");
