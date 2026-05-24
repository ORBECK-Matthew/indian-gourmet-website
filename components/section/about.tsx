"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { restaurant } from "@/lib/data";

// Reusable scroll-reveal wrapper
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
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const { about } = restaurant;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[var(--brand-surface)] overflow-hidden py-28 md:py-40"
    >
      {/* Background texture — subtle noise */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />

      {/* Accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-[0.06]"
        style={{
          background: `radial-gradient(circle, var(--brand-primary), transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Top label */}
        <Reveal className="flex items-center gap-4 mb-16 md:mb-24">
          <div
            className="w-8 h-px bg-[var(--brand-primary)]"
            aria-hidden="true"
          />
          <span className="text-[var(--brand-primary)] text-xs font-semibold tracking-[0.3em] uppercase">
            Notre histoire
          </span>
        </Reveal>

        {/* Main grid: image left, content right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — Image block */}
          <Reveal delay={0.1} className="relative order-2 lg:order-1">
            {/* Offset decorative frame */}
            <div
              aria-hidden="true"
              className="absolute -top-5 -left-5 w-full h-full border border-[var(--brand-primary)]/25 rounded-[var(--brand-radius-card)] pointer-events-none"
            />

            {/* Year badge */}
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -right-6 z-10 w-24 h-24 bg-[var(--brand-primary)] rounded-[var(--brand-radius-card)] flex flex-col items-center justify-center shadow-2xl"
            >
              <span className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-primary-fg)] text-2xl font-bold leading-none">
                {about.since}
              </span>
              <span className="text-[var(--brand-primary-fg)]/60 text-[9px] tracking-widest uppercase mt-1">
                Fondé
              </span>
            </div>

            {/* Image with parallax */}
            <div className="relative aspect-[4/5] rounded-[var(--brand-radius-card)] overflow-hidden">
              <motion.div
                style={{ y: imageY }}
                className="absolute inset-[-8%] will-change-transform"
              >
                <Image
                  src={about.image}
                  alt={about.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                  quality={85}
                />
              </motion.div>
              {/* Inner vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[var(--brand-secondary)]/40 via-transparent to-transparent"
              />
            </div>
          </Reveal>

          {/* Right — Content block */}
          <div className="order-1 lg:order-2 flex flex-col gap-8">

            {/* Heading */}
            <Reveal delay={0.05}>
              <h2
                id="about-heading"
                className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight"
              >
                L&apos;art de la{" "}
                <em className="not-italic text-[var(--brand-primary)]">
                  table
                </em>
                ,<br />
                réinventé.
              </h2>
            </Reveal>

            {/* Story */}
            <Reveal delay={0.12}>
              <p className="text-[var(--brand-text-muted)] text-base md:text-lg leading-relaxed font-light">
                {about.story}
              </p>
            </Reveal>

            {/* Mission statement — pull quote */}
            <Reveal delay={0.18}>
              <blockquote className="relative pl-6 border-l-2 border-[var(--brand-primary)]/60">
                <p className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)]/90 text-xl md:text-2xl italic leading-snug">
                  &quot;{about.mission}&quot;
                </p>
              </blockquote>
            </Reveal>

            {/* Stats row */}
            <Reveal delay={0.24}>
              <div
                className="grid grid-cols-3 gap-0 mt-4 pt-8 border-t border-[var(--brand-border)]"
                role="list"
                aria-label="Chiffres clés"
              >
                {about.stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    role="listitem"
                    className={`flex flex-col gap-1 ${
                      i > 0 ? "pl-6 border-l border-[var(--brand-border)]" : ""
                    }`}
                  >
                    <span className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-primary)] text-3xl md:text-4xl font-semibold">
                      {stat.value}
                    </span>
                    <span className="text-[var(--brand-text-muted)] text-xs tracking-wider uppercase leading-tight">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Subtle CTA */}
            <Reveal delay={0.28}>
              <a
                href="#reservation"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#reservation")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-3 text-[var(--brand-primary)] text-sm font-semibold tracking-[0.2em] uppercase group w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-[var(--brand-radius-card)]"
              >
                Réserver une table
                <span
                  aria-hidden="true"
                  className="block w-8 h-px bg-[var(--brand-primary)] transition-all duration-300 group-hover:w-14"
                />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}