"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MapPin, Clock, Star } from "lucide-react";
import { restaurant } from "@/lib/data";

// --- Helpers ---

const DAY_KEYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;

type DayKey = (typeof DAY_KEYS)[number];

function getTodayHours(): string {
  const dayKey = DAY_KEYS[new Date().getDay()] as DayKey;
  const hours = restaurant.hours[dayKey];
  if (!hours) return "Fermé aujourd'hui";
  return `${hours.open} – ${hours.close}`;
}

function getCityFromAddress(address: string): string {
  // e.g. "12 Rue de la République, Nouméa, Nouvelle-Calédonie" → "Nouméa"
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
        className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"
      />
      {/* Subtle vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]"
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
          className="w-16 h-px bg-[var(--color-primary)] mb-7"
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
          className="font-playfair text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-none mb-5"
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
          className="text-white/70 text-base sm:text-lg md:text-xl font-light tracking-widest uppercase max-w-lg mb-9"
        >
          {restaurant.meta.tagline}
        </motion.p>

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
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs sm:text-sm font-medium tracking-wide px-4 py-2 rounded-full"
            >
              <badge.icon
                size={13}
                className="text-[var(--color-primary)] shrink-0"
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
            className="inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-black font-semibold tracking-wider uppercase text-sm px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-[var(--color-primary)]/30 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black min-w-[200px]"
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
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/40 hover:border-white/70 font-semibold tracking-wider uppercase text-sm px-8 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black min-w-[200px]"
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
        <span className="text-white/30 text-xs tracking-widest uppercase">
          Défiler
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-[var(--color-primary)]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
