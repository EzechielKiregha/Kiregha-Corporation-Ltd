"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export function Reveal({ children, className, delay = 0, as = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" }) {
  const reduceMotion = useReducedMotion();
  const shared = {
    className,
    variants: revealVariants,
    initial: reduceMotion ? "visible" : "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.16 },
    transition: { duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  };
  return as === "section"
    ? <motion.section {...shared}>{children}</motion.section>
    : <motion.div {...shared}>{children}</motion.div>;
}

export function Stagger({ children, className, role, "aria-label": ariaLabel }: { children: ReactNode; className?: string; role?: string; "aria-label"?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      role={role}
      aria-label={ariaLabel}
      initial={reduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={revealVariants} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function ProcessProgressLine() {
  return (
    <motion.div
      className="process-journey-line"
      aria-hidden="true"
      variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
      transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
