"use client";

import { motion } from "framer-motion";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
}

export function GradientText({
  children,
  className = "",
  animate = false,
}: GradientTextProps) {
  const Component = animate ? motion.span : "span";

  return (
    <Component
      className={`gradient-text ${className}`}
      {...(animate && {
        animate: {
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        },
        transition: {
          duration: 5,
          repeat: Infinity,
        },
      })}
    >
      {children}
    </Component>
  );
}
