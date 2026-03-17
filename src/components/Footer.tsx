"use client";

import Image from "next/image";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#programs", label: "Programs" },
  { href: "#gallery", label: "Gallery" },
  { href: "#schedule", label: "Schedule" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-dark-border bg-dark-card py-12 sm:py-16 pb-[calc(1rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 items-start">
          {/* Logo + tagline */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Midtown Boxing Fitness"
                width={40}
                height={40}
                className="rounded-full shrink-0"
              />
              <span className="font-[family-name:var(--font-bebas)] text-lg sm:text-xl tracking-wider text-white">
                MIDTOWN BOXING FITNESS
              </span>
            </div>
            <p className="text-muted text-xs sm:text-sm leading-relaxed">
              No-contact boxing fitness for all ages and ability levels.
              Building strength, endurance, and community in Fresno, CA.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-2 sm:gap-3">
            <span className="font-[family-name:var(--font-bebas)] text-xs sm:text-sm tracking-[0.3em] text-gold mb-1 sm:mb-2">
              NAVIGATE
            </span>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted text-sm hover:text-gold transition-colors py-1 min-h-[44px] flex items-center sm:min-h-0 sm:py-0"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="space-y-2 sm:space-y-3">
            <span className="font-[family-name:var(--font-bebas)] text-xs sm:text-sm tracking-[0.3em] text-gold mb-1 sm:mb-2 block">
              CONTACT
            </span>
            <p className="text-muted text-xs sm:text-sm">
              1821 N Helm Ave, Fresno, CA
            </p>
            <p className="text-muted text-sm">
              Mon &amp; Wed @ 5:00 PM
            </p>
            <a
              href="https://www.instagram.com/midtown_boxing_fitness/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold text-sm hover:text-gold-light transition-colors inline-flex items-center gap-2 mt-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              @midtown_boxing_fitness
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-dark-border flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-center sm:text-left">
          <p className="text-muted/50 text-[10px] sm:text-xs tracking-wider">
            &copy; {new Date().getFullYear()} MIDTOWN BOXING FITNESS. ALL RIGHTS RESERVED.
          </p>
          <p className="text-muted/30 text-xs tracking-wider">
            FRESNO, CA
          </p>
        </div>
      </div>
    </footer>
  );
}
