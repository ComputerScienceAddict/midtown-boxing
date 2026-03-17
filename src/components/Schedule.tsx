"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const schedule = [
  { day: "MONDAY", time: "5:00 PM", type: "Boxing Fundamentals", active: true },
  { day: "TUESDAY", time: "—", type: "Rest Day", active: false },
  { day: "WEDNESDAY", time: "5:00 PM", type: "Boxing Fundamentals", active: true },
  { day: "THURSDAY", time: "—", type: "Rest Day", active: false },
  { day: "FRIDAY", time: "—", type: "Rest Day", active: false },
  { day: "SATURDAY", time: "11:00 AM", type: "Special Sessions", active: true },
  { day: "SUNDAY", time: "—", type: "Rest Day", active: false },
];

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "NON-CONTACT",
    description: "Mitts, bags, footwork. No one gets hit.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "SMALL GROUPS",
    description: "Limited spots so Coach E can work with everyone.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "ALL LEVELS",
    description: "First time or been at it a while — same class.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "FAMILY",
    description: "Same crew most nights. Kids in the mix too.",
  },
];

export default function Schedule() {
  return (
    <section id="schedule" className="relative py-20 sm:py-28 lg:py-32 bg-dark-card">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12 sm:mb-20">
          <span className="font-[family-name:var(--font-bebas)] text-gold text-sm sm:text-lg tracking-[0.3em]">
            WHEN TO TRAIN
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl lg:text-7xl text-white mt-2 leading-none">
            CLASS{" "}
            <span className="text-gradient">SCHEDULE</span>
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Schedule table */}
          <AnimatedSection>
            <div className="space-y-2">
              {schedule.map((item, i) => (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex items-center justify-between p-3 sm:p-4 border transition-colors ${
                    item.active
                      ? "border-gold/30 bg-gold/5 hover:bg-gold/10"
                      : "border-dark-border bg-dark/50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        item.active ? "bg-gold animate-pulse-gold" : "bg-dark-border"
                      }`}
                    />
                    <span className="font-[family-name:var(--font-bebas)] text-base sm:text-xl tracking-wider text-white">
                      {item.day}
                    </span>
                  </div>
                  <div className="text-right">
                    <div
                      className={`font-[family-name:var(--font-bebas)] text-xl tracking-wider ${
                        item.active ? "text-gold" : "text-muted/40"
                      }`}
                    >
                      {item.time}
                    </div>
                    <div className="text-xs text-muted tracking-wider">
                      {item.type}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pricing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 sm:mt-8 p-4 sm:p-6 border border-gold/30 bg-gold/5 text-center"
            >
              <div className="font-[family-name:var(--font-bebas)] text-5xl text-gold">
                $20
              </div>
              <div className="font-[family-name:var(--font-bebas)] text-xl text-white tracking-wider mt-1">
                CASH AT DOOR
              </div>
              <div className="text-muted text-sm mt-2">13+</div>
            </motion.div>
          </AnimatedSection>

          {/* Features */}
          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="p-4 sm:p-6 border border-dark-border hover:border-gold/30 transition-colors group"
                >
                  <div className="text-gold mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="font-[family-name:var(--font-bebas)] text-lg sm:text-xl text-white tracking-wider mb-1 sm:mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted text-xs sm:text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Coach card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-4 sm:mt-6 p-4 sm:p-6 border border-gold/30 bg-gold/5"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gold flex items-center justify-center shrink-0">
                  <span className="font-[family-name:var(--font-bebas)] text-2xl sm:text-3xl text-black">
                    E
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-bebas)] text-xl sm:text-2xl text-white tracking-wider">
                    COACH E
                  </h3>
                  <p className="text-muted text-xs sm:text-sm">
                    Runs the class. Certified boxing fitness, 4+ years.
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
