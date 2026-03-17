"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const programs = [
  {
    title: "THE CROSS",
    description:
      "DB training for the cross builds strength & endurance. Practicing your cross with DB's increases power. Consistent practice contributes to a more explosive cross.",
    image: "/images/training-cross-cover.jpg",
    benefits: ["Functional Strength", "Explosive Power", "Coordination & Agility"],
  },
  {
    title: "THE LEAD HOOK",
    description:
      "Drills for the lead hook help gauge range. Practicing on mitts improves timing & accuracy. Throw it while moving, to the head & body — keep them guessing.",
    image: "/images/training-hook-1.jpg",
    benefits: ["Range & Timing", "Head & Body", "Unpredictability"],
  },
  {
    title: "THE REAR HOOK",
    description:
      "Drills for the rear hook help improve defensive readiness. Working the heavy bag builds power. Practice on mitts to improve balance and weight transfer.",
    image: "/images/training-rear-hook-cover.jpg",
    benefits: ["New Angles of Attack", "Heavy Bag Power", "Inside Fighting"],
  },
  {
    title: "THE LEAD UPPERCUT",
    description:
      "The lead uppercut increases core and leg strength. It can be thrown at close range to develop power. Training it adds unpredictability to your combinations.",
    image: "/images/training-uppercut-1.jpg",
    benefits: ["Core & Legs", "Close Range Power", "Shoulder Endurance"],
  },
  {
    title: "BOXING STANCE",
    description:
      "Your boxing stance is your foundation. Staying in your stance helps defend punches quickly. Drilling builds mobility — bent knees help shift weight and stay grounded.",
    image: "/images/training-stance-1.jpg",
    benefits: ["Your Foundation", "Quick Defense", "Weight Shifting"],
  },
  {
    title: "NO CONTACT BOXING",
    description:
      "A safe, effective way to relieve stress. It aids problem solving skills in day to day life. All ability levels are accommodated. Transferrable skills to other sports.",
    image: "/images/no-contact-cover.jpg",
    benefits: ["Stress Relief", "Healthy Routines", "All Ages Welcome"],
  },
];

export default function Programs() {
  return (
    <section id="programs" className="relative py-20 sm:py-28 lg:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12 sm:mb-20">
          <span className="font-[family-name:var(--font-bebas)] text-gold text-sm sm:text-lg tracking-[0.3em]">
            WHAT WE WORK ON
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl lg:text-7xl text-white mt-2 leading-none px-1">
            TRAINING{" "}
            <span className="text-gradient">FUNDAMENTALS</span>
          </h2>
          <p className="text-muted text-sm sm:text-lg mt-3 sm:mt-4 max-w-2xl mx-auto px-2">
            Every class breaks down real boxing technique. Swipe right to see your student.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group relative bg-dark-card border border-dark-border overflow-hidden card-hover"
            >
              {/* Image */}
              <div className="relative h-52 sm:h-64 overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-dark-card/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                <h3 className="font-[family-name:var(--font-bebas)] text-2xl sm:text-3xl text-white tracking-wider">
                  {program.title}
                </h3>
                <p className="text-muted text-xs sm:text-sm leading-relaxed line-clamp-3 sm:line-clamp-none">
                  {program.description}
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1 sm:pt-2">
                  {program.benefits.map((benefit) => (
                    <span
                      key={benefit}
                      className="text-[10px] sm:text-xs tracking-wider text-gold/80 border border-gold/20 px-2 py-0.5 sm:px-3 sm:py-1 bg-gold/5"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>

              {/* Gold accent line */}
              <div className="absolute top-0 left-0 w-0 h-1 bg-gold transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
