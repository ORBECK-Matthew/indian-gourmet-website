"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { restaurant } from "@/lib/data";
import { useTranslations } from "next-intl";
import { Link } from "next-view-transitions";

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
  const t = useTranslations("about");
  const { about } = restaurant;
  const sectionRef = useRef<HTMLElement>(null);

  // Les valeurs numériques restent dans restaurant.json
  // Les labels sont traduits via messages/
  const stats = [
    { value: about.stats[0].value, label: t("stats.rating") },
    { value: about.stats[1].value, label: t("stats.reviews") },
    { value: about.stats[2].value, label: t("stats.years") },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[var(--brand-surface)] overflow-hidden py-28 md:py-40"
    >
      {/* Background texture */}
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
            {t("label")}
          </span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-16 lg:gap-24 items-center">
          <div className="order-1 lg:order-2 flex flex-col gap-8">
            {/* Heading */}
            <Reveal delay={0.05}>
              <h2
                id="about-heading"
                className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight"
              >
                {t("heading1")}{" "}
                <em className="not-italic text-[var(--brand-primary)]">
                  {t("headingAccent")}
                </em>
                ,<br />
                {t("heading2")}
              </h2>
            </Reveal>

            {/* Story */}
            <Reveal delay={0.12}>
              <p className="text-[var(--brand-text-muted)] text-base md:text-lg leading-relaxed font-light">
                {t("story")}
              </p>
            </Reveal>

            {/* Mission */}
            <Reveal delay={0.18}>
              <blockquote className="relative pl-6 border-l-2 border-[var(--brand-primary)]/60">
                <p className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)]/90 text-xl md:text-2xl italic leading-snug">
                  &quot;{t("mission")}&quot;
                </p>
              </blockquote>
            </Reveal>

            {/* Stats */}
            <Reveal delay={0.24}>
              <div
                className="grid grid-cols-3 gap-0 mt-4 pt-8 border-t border-[var(--brand-border)]"
                role="list"
                aria-label={t("statsLabel")}
              >
                {stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    role="listitem"
                    className={`flex flex-col gap-1 ${
                      i > 0 ? "pl-6 border-l border-[var(--brand-border)]" : ""
                    }`}
                  >
                    <span className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-primary)] text-3xl md:text-4xl font-semibold">
                      {stat.value}{" "}
                    </span>
                    <span className="text-[var(--brand-text-muted)] text-xs tracking-wider uppercase leading-tight">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* CTA */}
            <Reveal delay={0.28}>
              <Link
                href="/#reservation"
                className="inline-flex items-center gap-3 text-[var(--brand-primary)] text-sm font-semibold tracking-[0.2em] uppercase group w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-[var(--brand-radius-card)]"
              >
                {t("cta")}
                <span
                  aria-hidden="true"
                  className="block w-8 h-px bg-[var(--brand-primary)] transition-all duration-300 group-hover:w-14"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
