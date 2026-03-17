"use client";

import { motion, type MotionProps } from "framer-motion";
import * as React from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
} & Omit<MotionProps, "children">;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 10,
  ...props
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -20% 0px" }}
      transition={{ duration: 0.55, ease: [0.21, 0.61, 0.35, 1], delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

