"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Top hairline scroll progress bar synchronized to window scroll via spring physics.
 */
export function ScrollProgressBar() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-brand shadow-[0_0_8px_rgba(229,255,93,0.65)]"
    />
  );
}

/**
 * Smooth scroll-linked vertical parallax layer.
 * Bounded offsets ensure zero layout overlap or collision across viewports.
 */
export function ParallaxLayer({
  children,
  range = 18,
  className,
}: {
  children: React.ReactNode;
  range?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const y = useTransform(smoothProgress, [0, 1], [range, -range]);

  return (
    <div ref={ref} className={cn("min-w-0", className)}>
      <motion.div
        style={reduced ? undefined : { y }}
        className="min-w-0 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Hero-specific parallax depth stage: background canvas drifts slower than foreground content.
 */
export function ParallaxHeroStage({
  background,
  children,
  className,
}: {
  background: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  const bgY = useTransform(smooth, [0, 1], ["0px", "90px"]);
  const fgY = useTransform(smooth, [0, 1], ["0px", "36px"]);
  const fgOpacity = useTransform(smooth, [0, 0.85, 1], [1, 0.92, 0.65]);

  return (
    <section ref={ref} className={className}>
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { y: bgY }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {background}
      </motion.div>
      <motion.div
        style={reduced ? undefined : { y: fgY, opacity: fgOpacity }}
        className="relative z-10 flex min-w-0 flex-1 flex-col justify-center will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}

/**
 * Smooth viewport reveal wrapper for sections and detail blocks across every route.
 */
export function ParallaxSectionReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={cn("min-w-0", className)}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  );
}
