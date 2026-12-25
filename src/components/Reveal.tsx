"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

interface RevealSectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  delay?: number;
  ariaLabelledBy?: string;
}

export function RevealSection({
  children,
  id,
  className = "",
  delay = 0,
  ariaLabelledBy,
}: RevealSectionProps) {
  return (
    <motion.section
      id={id}
      aria-labelledby={ariaLabelledBy}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  index?: number;
}

export function RevealItem({
  children,
  className = "",
  index = 0,
}: RevealItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.055, 0.32),
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
