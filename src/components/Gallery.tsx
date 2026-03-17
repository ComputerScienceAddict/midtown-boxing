"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const images = [
  { src: "/images/training-cross-cover.jpg", alt: "Cross training cover", span: "col-span-2 row-span-2" },
  { src: "/images/training-hook-cover.jpg", alt: "Hook training", span: "" },
  { src: "/images/training-stance-cover.jpg", alt: "Stance training", span: "" },
  { src: "/images/no-contact-cover.jpg", alt: "No contact boxing", span: "col-span-2" },
  { src: "/images/training-uppercut-cover.jpg", alt: "Uppercut training", span: "" },
  { src: "/images/training-rear-hook-1.jpg", alt: "Rear hook training", span: "" },
  { src: "/images/training-cross-1.jpg", alt: "Cross drill", span: "" },
  { src: "/images/training-hook-1.jpg", alt: "Hook drill", span: "col-span-2" },
  { src: "/images/no-contact-1.jpg", alt: "No contact group", span: "" },
  { src: "/images/training-stance-1.jpg", alt: "Stance drill", span: "" },
  { src: "/images/training-uppercut-1.jpg", alt: "Uppercut drill", span: "" },
  { src: "/images/training-cross-2.jpg", alt: "Cross practice", span: "" },
  { src: "/images/training-rear-hook-2.jpg", alt: "Rear hook practice", span: "col-span-2" },
  { src: "/images/training-hook-2.jpg", alt: "Hook practice", span: "" },
  { src: "/images/no-contact-2.jpg", alt: "No contact training", span: "" },
  { src: "/images/training-stance-2.jpg", alt: "Stance practice", span: "" },
  { src: "/images/training-uppercut-2.jpg", alt: "Uppercut practice", span: "" },
  { src: "/images/training-rear-hook-cover.jpg", alt: "Rear hook cover", span: "col-span-2" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative py-20 sm:py-28 lg:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-10 sm:mb-20">
          <span className="font-[family-name:var(--font-bebas)] text-gold text-sm sm:text-lg tracking-[0.3em]">
            IN THE GYM
          </span>
          <h2 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl lg:text-7xl text-white mt-2 leading-none">
            SEE YOUR{" "}
            <span className="text-gradient">STUDENT</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 sm:gap-2 auto-rows-[120px] sm:auto-rows-[160px] md:auto-rows-[200px]">
          {images.map((image, i) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: (i % 6) * 0.05, duration: 0.5 }}
              className={`relative overflow-hidden cursor-pointer group active:opacity-90 ${image.span}`}
              onClick={() => setSelectedImage(image.src)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setSelectedImage(image.src)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <div className="w-12 h-12 border-2 border-gold rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4 sm:p-6 cursor-pointer pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl max-h-[85vh] w-full aspect-[3/4] sm:aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Gallery image"
                fill
                className="object-contain"
              />
            </motion.div>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-white active:text-gold transition-colors"
              aria-label="Close"
            >
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
