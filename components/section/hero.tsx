"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MapPin, Clock, Star } from "lucide-react";
import { restaurant } from "@/lib/data";

// --- Helpers ---

const DAY_KEYS = [
  "sunday", "monday", "tuesday", "wednesday",
  "thursday", "friday", "saturday",
] as const;

type DayKey = (typeof DAY_KEYS)[number];

function getTodayHours(): string {
  const dayKey = DAY_KEYS[new Date().getDay()] as DayKey;
  const hours = restaurant.hours[dayKey];
  if (!hours) return "Fermé aujourd'hui";
  return `${hours.open} – ${hours.close}`;
}

function getCityFromAddress(address: string): string {
  const parts = address.split(",");
  return parts[1]?.trim() ?? parts[0]?.trim() ?? address;
}

// --- Component ---

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const heroImage = restaurant.gallery[0]?.src ?? "/images/hero.png";
  const heroImageAlt =
    restaurant.gallery[0]?.alt ?? `Intérieur de ${restaurant.meta.name}`;

  const todayHours = getTodayHours();
  const city = getCityFromAddress(restaurant.contact.address);

  const badges = [
    {
      icon: Clock,
      label: todayHours,
      ariaLabel: `Horaires aujourd'hui: ${todayHours}`,
    },
    {
      icon: MapPin,
      label: city,
      ariaLabel: `Localisation: ${city}`,
    },
    {
      icon: Star,
      label: "Gastronomie fine",
      ariaLabel: "Restaurant gastronomique",
    },
  ];

  return (
    <section
      ref={ref}
      id="hero"
      aria-label="Section principale"
      className="relative w-full h-[85svh] md:h-[100svh] overflow-hidden flex items-center justify-center"
    >
      {/* Parallax background image */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 scale-110 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src={heroImage}
          alt={heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={90}
        />
      </motion.div>

      {/* Gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[var(--brand-secondary)]/60 via-[var(--brand-secondary)]/40 to-[var(--brand-secondary)]/80"
      />
      {/* Subtle vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,color-mix(in_oklch,var(--brand-secondary)_60%,transparent)_100%)]"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-5 md:px-8 max-w-4xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15, delayChildren: 0.3 },
          },
        }}
      >
        {/* Ornamental line */}
        <motion.div
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            visible: {
              scaleX: 1,
              opacity: 1,
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="w-16 h-px bg-[var(--brand-primary)] mb-7"
          aria-hidden="true"
        />

        {/* Restaurant Name */}
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-none mb-5"
        >
          {restaurant.meta.name}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="text-[var(--brand-text-muted)] text-base sm:text-lg md:text-xl font-light tracking-widest uppercase max-w-lg mb-9"
        >
          {restaurant.meta.tagline}
        </motion.p>

        {/* Badges */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="flex flex-wrap justify-center gap-3 mb-10"
          role="list"
          aria-label="Informations clés"
        >
          {badges.map((badge) => (
            <div
              key={badge.label}
              role="listitem"
              aria-label={badge.ariaLabel}
              className="inline-flex items-center gap-2 bg-[var(--brand-text)]/10 backdrop-blur-sm border border-[var(--brand-text)]/20 text-[var(--brand-text)]/90 text-xs sm:text-sm font-medium tracking-wide px-4 py-2 rounded-[var(--brand-radius-btn)]"
            >
              <badge.icon
                size={13}
                className="text-[var(--brand-primary)] shrink-0"
                aria-hidden="true"
              />
              {badge.label}
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary CTA */}
          <a
            href="#reservation"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#reservation")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center justify-center gap-2 bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-[var(--brand-primary-fg)] font-semibold tracking-wider uppercase text-sm px-8 py-3.5 rounded-[var(--brand-radius-btn)] transition-all duration-300 hover:shadow-[0_8px_32px_var(--brand-shadow-primary)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand-secondary)] min-w-[200px]"
          >
            Réserver une table
          </a>

          {/* Secondary CTA */}
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#menu")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-[var(--brand-text)]/10 text-[var(--brand-text)] border border-[var(--brand-text)]/40 hover:border-[var(--brand-text)]/70 font-semibold tracking-wider uppercase text-sm px-8 py-3.5 rounded-[var(--brand-radius-btn)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-text)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand-secondary)] min-w-[200px]"
          >
            Voir le menu
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[var(--brand-text-muted)] text-xs tracking-widest uppercase">
          Défiler
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-[var(--brand-primary)]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}