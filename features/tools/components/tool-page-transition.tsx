"use client";

import {motion} from "framer-motion";

interface ToolPageTransitionProps {
  children: React.ReactNode;
}

export function ToolPageTransition({children}: ToolPageTransitionProps) {
  return (
    <motion.div
      initial={{opacity: 0, y: 18}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.35, ease: "easeOut"}}
      className="space-y-8"
    >
      {children}
    </motion.div>
  );
}
