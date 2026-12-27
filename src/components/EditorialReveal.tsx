"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Subtle compositor-only entrance animation for editorial blocks.
 * Respects reduced-motion via parent MotionConfig.
 */
export function EditorialReveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: Math.min(y, 12) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.4,
        delay: Math.min(delay, 0.12),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
