"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const stats = [
  { value: "4+", label: "Years Coaching" },
  { value: "MON/WED", label: "@ 5PM" },
  { value: "$20", label: "Cash at Door" },
  { value: "13+", label: "Ages Welcome" },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <div className="space-y-6 sm:space-y-8">
            <AnimatedSection>
              <span className="font-[family-name:var(--font-bebas)] text-gold text-sm sm:text-lg tracking-[0.3em]">
                WHO WE ARE
              </span>
              <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl lg:text-7xl text-white mt-2 leading-none">
                MORE THAN A GYM.
                <br />
                <span className="text-gradient">A FAMILY.</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-muted text-base sm:text-lg leading-relaxed">
                We&apos;re out of a gym on Helm Ave in Fresno. <strong className="text-white">Coach E</strong> runs
                non-contact boxing classes Mon/Wed at 5PM. Certified boxing fitness
                coach, 4+ years in. Small group sessions, all ability levels.
              </p>
              <p className="text-muted text-base sm:text-lg leading-relaxed mt-4">
                It promotes discipline, supports performance in other sports, and
                builds community. Learn, grow, &amp; train together. Ages 13+.
                $20 cash at the door. That&apos;s it.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-4 sm:pt-6">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="text-center py-2 sm:py-0"
                  >
                    <div className="font-[family-name:var(--font-bebas)] text-2xl sm:text-4xl text-gold">
                      {stat.value}
                    </div>
                    <div className="text-[10px] sm:text-xs text-muted tracking-widest uppercase mt-0.5 sm:mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Image collage */}
          <AnimatedSection delay={0.2} className="relative">
            <div className="relative grid grid-cols-2 gap-2 sm:gap-4">
              <div className="space-y-2 sm:space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src="/images/training-hook-cover.jpg"
                    alt="Boxing training"
                    fill
                    className="object-cover image-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="/images/no-contact-1.jpg"
                    alt="Group training"
                    fill
                    className="object-cover image-zoom"
                  />
                </div>
              </div>
              <div className="space-y-2 sm:space-y-4 pt-4 sm:pt-8">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="/images/training-cross-1.jpg"
                    alt="Cross training"
                    fill
                    className="object-cover image-zoom"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src="/images/training-uppercut-cover.jpg"
                    alt="Uppercut training"
                    fill
                    className="object-cover image-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
              </div>
              {/* Decorative border */}
              <div className="absolute -inset-2 sm:-inset-4 border border-gold/20 -z-10" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
