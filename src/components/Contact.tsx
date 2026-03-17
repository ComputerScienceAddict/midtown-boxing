"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  return (
    <section id="contact" className="relative py-20 sm:py-28 lg:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12 sm:mb-20">
          <span className="font-[family-name:var(--font-bebas)] text-gold text-sm sm:text-lg tracking-[0.3em]">
            PULL UP
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl lg:text-7xl text-white mt-2 leading-none">
            FIND{" "}
            <span className="text-gradient">US</span>
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Map / Location */}
          <AnimatedSection>
            <div className="relative aspect-[4/3] sm:aspect-square lg:aspect-auto lg:h-full min-h-[260px] sm:min-h-[400px] overflow-hidden border border-dark-border rounded-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3194.8!2d-119.7736!3d36.7684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ2JzA2LjIiTiAxMTnCsDQ2JzI1LjAiVw!5e0!3m2!1sen!2sus!4v1600000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(20%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Midtown Boxing Fitness Location"
              />
              <div className="absolute inset-0 pointer-events-none border border-gold/10" />
            </div>
          </AnimatedSection>

          {/* Contact info */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-6 sm:space-y-8">
              {/* Address */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-3 sm:gap-4"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 border border-gold/30 flex items-center justify-center shrink-0 rounded-sm">
                  <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-bebas)] text-lg sm:text-xl text-white tracking-wider">
                    LOCATION
                  </h3>
                  <p className="text-muted text-sm sm:text-base mt-1">
                    1821 N Helm Ave<br />
                    Fresno, CA
                  </p>
                </div>
              </motion.div>

              {/* Schedule */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex gap-3 sm:gap-4"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 border border-gold/30 flex items-center justify-center shrink-0 rounded-sm">
                  <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-bebas)] text-lg sm:text-xl text-white tracking-wider">
                    CLASS TIMES
                  </h3>
                  <p className="text-muted text-sm sm:text-base mt-1">
                    Monday &amp; Wednesday @ 5:00 PM<br />
                    Saturday @ 11:00 AM (Special Sessions)
                  </p>
                </div>
              </motion.div>

              {/* Entry fee */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex gap-3 sm:gap-4"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 border border-gold/30 flex items-center justify-center shrink-0 rounded-sm">
                  <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-bebas)] text-lg sm:text-xl text-white tracking-wider">
                    PRICING
                  </h3>
                  <p className="text-muted text-sm sm:text-base mt-1">
                    $20 Cash Entry Fee<br />
                    Ages 13+ Welcome
                  </p>
                </div>
              </motion.div>

              {/* Social / Instagram */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex gap-3 sm:gap-4"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 border border-gold/30 flex items-center justify-center shrink-0 rounded-sm">
                  <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-bebas)] text-lg sm:text-xl text-white tracking-wider">
                    FOLLOW US
                  </h3>
                  <a
                    href="https://www.instagram.com/midtown_boxing_fitness/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:text-gold-light transition-colors mt-1 inline-block"
                  >
                    @midtown_boxing_fitness
                  </a>
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="pt-4"
              >
                <a
                  href="https://www.instagram.com/midtown_boxing_fitness/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full sm:w-auto text-center font-[family-name:var(--font-bebas)] text-lg sm:text-xl tracking-widest bg-gold text-black px-8 py-4 min-h-[52px] flex items-center justify-center hover:bg-gold-light transition-all duration-300 active:scale-[0.98] rounded-sm"
                >
                  MESSAGE US ON INSTAGRAM
                </a>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
