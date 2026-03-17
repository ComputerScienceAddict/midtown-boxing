"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function ParallaxText() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[45vh] sm:h-[55vh] lg:h-[60vh] overflow-hidden flex items-center justify-center"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/no-contact-cover.jpg"
          alt="Boxing community"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-4 sm:px-6">
        <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] text-white leading-none tracking-wider">
          COME
        </h2>
        <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] text-gradient leading-none tracking-wider">
          TRAIN
        </h2>
        <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] text-white leading-none tracking-wider">
          WITH US
        </h2>
      </motion.div>
    </section>
  );
}
