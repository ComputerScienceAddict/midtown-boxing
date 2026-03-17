"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] min-h-screen flex items-center justify-center overflow-hidden pb-[env(safe-area-inset-bottom)]">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/training-stance-cover.jpg"
          alt="Boxing training"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 max-w-5xl mx-auto w-full">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 sm:mb-8 relative w-[200px] h-[167px] sm:w-[280px] sm:h-[233px]"
        >
          <Image
            src="/images/logo-badge.png"
            alt="Midtown Boxing Fitness"
            fill
            className="object-contain drop-shadow-2xl"
            priority
            sizes="280px"
          />
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="space-y-4"
        >
          <h1 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-7xl lg:text-8xl tracking-wider text-white leading-tight">
            BOXING
            <span className="text-gradient block text-5xl sm:text-8xl lg:text-9xl">
              FITNESS
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted max-w-xl mx-auto leading-relaxed break-words">
            <span className="block sm:inline">1821 N Helm Ave</span>
            <span className="hidden sm:inline"> &bull; </span>
            <span className="block sm:inline">Fresno, CA</span>
            <span className="hidden sm:inline"> &bull; </span>
            <span className="block sm:inline">Mon/Wed @ 5PM</span>
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-10 w-full max-w-sm sm:max-w-none sm:w-auto"
        >
          <a
            href="#contact"
            className="font-[family-name:var(--font-bebas)] text-lg sm:text-xl tracking-widest bg-gold text-black px-8 py-4 min-h-[52px] flex items-center justify-center hover:bg-gold-light transition-all duration-300 active:scale-[0.98] rounded-sm"
          >
            START TRAINING
          </a>
          <a
            href="#programs"
            className="font-[family-name:var(--font-bebas)] text-lg sm:text-xl tracking-widest border-2 border-white/20 text-white px-8 py-4 min-h-[52px] flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300 active:scale-[0.98] rounded-sm"
          >
            VIEW PROGRAMS
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 pb-[env(safe-area-inset-bottom)]"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          >
            <motion.div className="w-1.5 h-1.5 bg-gold rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
