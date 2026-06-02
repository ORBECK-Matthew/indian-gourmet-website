"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { restaurant } from "@/lib/data";
import { useTranslations } from "next-intl";
import type { Testimonial } from "@/lib/types";
import { scrollTo } from "@/lib/scroll";

// ─── Star rating ──────────────────────────────────────────────────────────────

function Stars({ rating }: { rating: number }) {
  const t = useTranslations("testimonials");

  return (
    <div
      className="flex items-center gap-0.5"
      role="img"
      aria-label={t("starsLabel", { rating })}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="11"
          height="11"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 1l1.236 2.504 2.764.402-2 1.95.472 2.752L6 7.27 3.528 8.608 4 5.856 2 3.906l2.764-.402L6 1z"
            fill={i < rating ? "var(--brand-primary)" : "none"}
            stroke={
              i < rating
                ? "var(--brand-primary)"
                : "color-mix(in oklch, var(--brand-text) 20%, transparent)"
            }
            strokeWidth="0.8"
          />
        </svg>
      ))}
    </div>
  );
}

// ─── Single card ──────────────────────────────────────────────────────────────

function TestimonialCard({
  item,
  index,
  isActive,
}: {
  item: Testimonial;
  index: number;
  isActive: boolean;
}) {
  const t = useTranslations("testimonials");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative flex flex-col gap-5 p-7 md:p-8 rounded-[var(--brand-radius-card)] border transition-all duration-500 ${
        isActive
          ? "border-[var(--brand-primary)]/40 bg-[var(--brand-primary)]/[0.06]"
          : "border-[var(--brand-border)] bg-[var(--brand-text)]/[0.025] hover:border-[var(--brand-text)]/15 hover:bg-[var(--brand-text)]/[0.04]"
      }`}
      role="article"
      aria-label={t("cardLabel", { author: item.author })}
    >
      <span
        aria-hidden="true"
        className="absolute top-4 right-6 font-[family-name:var(--brand-font-heading)] text-7xl leading-none select-none pointer-events-none text-[var(--brand-primary)]"
        style={{ opacity: 0.12 }}
      >
        &quot;
      </span>

      <Stars rating={item.rating} />

      {/* Le texte du témoignage n'est PAS traduit — c'est un vrai avis client */}
      <blockquote>
        <p className="text-[var(--brand-text)]/75 text-sm md:text-base leading-relaxed font-light italic">
          &quot;{item.text}&quot;
        </p>
      </blockquote>

      <footer className="flex items-center gap-3 pt-2 border-t border-[var(--brand-border)] mt-auto">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--brand-primary-fg)] font-semibold text-sm shrink-0 bg-[var(--brand-primary)]"
          aria-hidden="true"
        >
          {item.author.charAt(0)}
        </div>
        <div>
          <p className="text-[var(--brand-text)] text-sm font-medium leading-tight">
            {item.author}
          </p>
          {/* La localisation (Nouvelle-Calédonie) n'est pas traduite non plus */}
          <p className="text-[var(--brand-text-muted)] text-xs mt-0.5">
            {item.location}
          </p>
        </div>
      </footer>
    </motion.div>
  );
}

// ─── Reveal wrapper ───────────────────────────────────────────────────────────

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Mobile carousel dots ─────────────────────────────────────────────────────

function Dots({
  count,
  active,
  onSelect,
}: {
  count: number;
  active: number;
  onSelect: (i: number) => void;
}) {
  const t = useTranslations("testimonials");

  return (
    <div
      className="flex items-center justify-center gap-2 mt-6"
      role="tablist"
      aria-label={t("dotsLabel")}
    >
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          role="tab"
          aria-selected={i === active}
          aria-label={t("dotLabel", { index: i + 1 })}
          onClick={() => onSelect(i)}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-full"
        >
          <motion.div
            animate={{
              width: i === active ? 24 : 6,
              backgroundColor:
                i === active
                  ? "var(--brand-primary)"
                  : "color-mix(in oklch, var(--brand-text) 20%, transparent)",
            }}
            transition={{ duration: 0.3 }}
            className="h-1.5 rounded-full"
          />
        </button>
      ))}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const testimonials = t.raw("reviews") as Testimonial[];
  const [activeIndex, setActiveIndex] = useState(0);

  const advance = useCallback(() => {
    setActiveIndex((i) => (i + 1) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    const timer = setInterval(advance, 5000);
    return () => clearInterval(timer);
  }, [advance]);

  const reviewCount = restaurant.about.stats[1].value;
  const ratingValue = restaurant.about.stats[0].value;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative bg-[var(--brand-surface)] overflow-hidden py-28 md:py-40"
    >
      {/* Giant background quote mark */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-16 left-1/2 -translate-x-1/2 font-[family-name:var(--brand-font-heading)] font-bold leading-none text-[var(--brand-primary)]"
        style={{
          fontSize: "clamp(280px, 35vw, 520px)",
          opacity: 0.025,
          lineHeight: 1,
        }}
      >
        &quot;
      </span>

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-[0.04]"
        style={{
          background: `radial-gradient(ellipse, var(--brand-primary), transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <div>
            <Reveal className="flex items-center gap-4 mb-6">
              <div
                className="w-8 h-px bg-[var(--brand-primary)]"
                aria-hidden="true"
              />
              <span className="text-[var(--brand-primary)] text-xs font-semibold tracking-[0.3em] uppercase">
                {t("label")}
              </span>
            </Reveal>

            <Reveal delay={0.07}>
              <h2
                id="testimonials-heading"
                className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight"
              >
                {t("heading1")}{" "}
                <em className="not-italic text-[var(--brand-primary)]">
                  {t("headingAccent")}
                </em>
                <br />
                {t("heading2")}
              </h2>
            </Reveal>
          </div>

          {/* Aggregate rating pill */}
          <Reveal delay={0.12} className="shrink-0">
            <div className="flex flex-col items-start md:items-end gap-2">
              <div className="flex items-center gap-2">
                <Stars rating={Number(ratingValue)} />
                <span className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-2xl font-semibold">
                  {ratingValue}
                </span>
              </div>
              <p className="text-[var(--brand-text-muted)] text-xs tracking-wide">
                {t("reviewsLabel", { count: reviewCount })}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Desktop: grid */}
        <div
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5"
          role="list"
          aria-label={t("gridLabel")}
        >
          {testimonials.map((item, i) => (
            <div key={item.author} role="listitem">
              <TestimonialCard item={item} index={i} isActive={false} />
            </div>
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden">
          <div
            className="relative overflow-hidden"
            role="region"
            aria-roledescription={t("carouselRoledescription")}
            aria-label={t("carouselLabel")}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                aria-live="polite"
              >
                <TestimonialCard
                  item={testimonials[activeIndex]}
                  index={0}
                  isActive
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <Dots
            count={testimonials.length}
            active={activeIndex}
            onSelect={setActiveIndex}
          />
        </div>

        {/* Bottom rule + note */}
        <Reveal
          delay={0.1}
          className="mt-16 pt-8 border-t border-[var(--brand-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="text-[var(--brand-text-muted)] text-xs tracking-wide">
            {t("note")}
          </p>
          <button
            onClick={() => {
              scrollTo("reservation");
            }}
            className="inline-flex items-center gap-3 text-[var(--brand-primary)] text-sm font-semibold tracking-[0.2em] uppercase group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-[var(--brand-radius-card)] cursor-pointer"
          >
            {t("cta")}
            <span
              aria-hidden="true"
              className="block w-8 h-px bg-[var(--brand-primary)] transition-all duration-300 group-hover:w-14"
            />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
