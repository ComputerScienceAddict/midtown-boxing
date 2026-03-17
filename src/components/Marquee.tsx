"use client";

import { motion } from "framer-motion";

interface MarqueeProps {
  text: string;
  reverse?: boolean;
}

export default function Marquee({ text, reverse = false }: MarqueeProps) {
  const items = Array(10).fill(text);

  return (
    <div className="overflow-hidden py-4 sm:py-6 border-y border-dark-border bg-dark-card/50">
      <motion.div
        animate={{ x: reverse ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        className="flex whitespace-nowrap gap-6 sm:gap-8"
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl md:text-8xl tracking-wider text-white/5 select-none flex items-center gap-6 sm:gap-8"
          >
            {item}
            <span className="text-gold/20 text-4xl">&#9733;</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
