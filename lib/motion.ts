/**
 * Shared Motion primitives — single source of truth for easing,
 * duration, and Framer Motion variant factories across the portfolio.
 *
 * CSS counterparts live in app/globals.css under "Motion tokens".
 */

import type { Variants } from "motion/react";

// ─── Easing ───────────────────────────────────────────────────────────────

/** Expo-out — the signature curve used for all entry animations */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Standard ease-in-out — state changes, toggles */
export const EASE_IN_OUT = [0.4, 0, 0.2, 1] as const;

// ─── Duration (seconds, for use in Motion) ────────────────────────────────

export const DUR = {
  fast: 0.15,
  base: 0.22,
  slow: 0.6,
  hero: 0.75,
} as const;

// ─── Variant factories ────────────────────────────────────────────────────

/**
 * Fade + translateY entry for content blocks.
 * Accepts `prefersReducedMotion` so every callsite can honour the OS setting.
 *
 * Usage:
 *   const variants = makeFadeUp(prefersReducedMotion);
 *   <motion.div variants={variants} initial="hidden" animate="show" custom={0.2} />
 */
export function makeFadeUp(prefersReducedMotion = false): Variants {
  return {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    show: (delay: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : DUR.slow,
        delay,
        ease: EASE_OUT,
      },
    }),
  };
}

/**
 * Stagger container — wraps children using makeFadeUp variants.
 *
 * Usage:
 *   const stagger = makeStagger(prefersReducedMotion);
 *   <motion.ul variants={stagger} initial="hidden" whileInView="show" />
 */
export function makeStagger(prefersReducedMotion = false): Variants {
  return {
    hidden: {},
    show: {
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.07 },
    },
  };
}

/**
 * Hero name reveal — slides up from below an overflow-hidden parent.
 * Returns spread-ready props for a motion element.
 *
 * Usage:
 *   <div style={{ overflow: "hidden" }}>
 *     <motion.h1 {...makeSlideReveal(prefersReducedMotion)}>D.RW</motion.h1>
 *   </div>
 */
export function makeSlideReveal(prefersReducedMotion = false) {
  return {
    initial: { y: prefersReducedMotion ? 0 : "105%" },
    animate: { y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : DUR.hero,
      ease: EASE_OUT,
    },
  } as const;
}

/**
 * Simple opacity fade for labels, dividers, and secondary elements.
 * Returns spread-ready props for a motion element with viewport trigger.
 *
 * Usage:
 *   <motion.span {...makeFadeIn(prefersReducedMotion)}>Label</motion.span>
 */
export function makeFadeIn(prefersReducedMotion = false) {
  return {
    initial: { opacity: prefersReducedMotion ? 1 : 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, margin: "-60px" } as const,
    transition: { duration: prefersReducedMotion ? 0 : DUR.base },
  } as const;
}

/**
 * Fade + translateY for whileInView sections (not initial page load).
 * Returns spread-ready props with viewport trigger.
 *
 * Usage:
 *   <motion.p {...makeScrollReveal(prefersReducedMotion, 0.1)}>...</motion.p>
 */
export function makeScrollReveal(prefersReducedMotion = false, delay = 0) {
  return {
    initial: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" } as const,
    transition: {
      duration: prefersReducedMotion ? 0 : DUR.slow,
      delay,
      ease: EASE_OUT,
    },
  } as const;
}
