"use client";

import { motion } from "framer-motion";

interface EmojiProps {
  emoji: string;
  size?: string; // Tailwind text size, e.g. "text-6xl"
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  rotate?: string;
  animateY?: number;
  animateScale?: number;
  duration?: number;
}

export default function Emoji({
  emoji,
  size = "text-5xl",
  top,
  bottom,
  left,
  right,
  rotate,
  animateY = 0,
  animateScale,
  duration = 0,
}: EmojiProps) {
  return (
    <div className="relative">
      <motion.div
        className={`absolute ${size}`}
        style={{ top, bottom, left, right, rotate }}
        animate={{
          y: animateY ? [0, animateY, 0] : undefined,
          scale: animateScale ? [1, animateScale, 1] : undefined,
        }}
        transition={{ duration, repeat: Infinity }}
      >
        {emoji}
      </motion.div>
    </div>
  );
}
