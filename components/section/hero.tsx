"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MapPin, Clock, Star } from "lucide-react";
import { restaurant } from "@/lib/data";
import { useTranslations } from "next-intl";
import {
  imageReveal,
  lineExpand,
  blurFade,
  fadeUp,
  gradientFade,
} from "@/lib/animations";
import { scrollTo } from "@/lib/scroll";

// ─── Types ──────────────────────────────────────────────────────────────────

const DAY_KEYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;
// ─── Helpers ────────────────────────────────────────────────────────────────

function getTodayHours(closedLabel: string): string {
  const dayKey = DAY_KEYS[new Date().getDay()];
  const day = restaurant.hours[dayKey];

  if (!day) return closedLabel;

  // Affiche toutes les périodes : "11:00 – 13:30 · 18:00 – 22:00"
  return day.periods.map((p) => `${p.open} – ${p.close}`).join(" · ");
}

function getCityFromAddress(address: string): string {
  const parts = address.split(",");
  return parts[1]?.trim() ?? parts[0]?.trim() ?? address;
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function Hero() {
  const t = useTranslations("hero"); // ← unique ajout structurel
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.06]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const heroImage = restaurant.gallery[0]?.src ?? "/images/hero.jpg";
  const heroImageAlt = restaurant.gallery[0]?.alt ?? `${restaurant.meta.name}`;
  const todayHours = getTodayHours(t("closedToday")); // ← label traduit
  const city = getCityFromAddress(restaurant.contact.address);

  const badges = [
    {
      icon: Clock,
      label: todayHours,
      ariaLabel: t("hoursLabel", { hours: todayHours }),
    },
    {
      icon: MapPin,
      label: city,
      ariaLabel: t("cityLabel", { address: restaurant.contact.address }),
    },
    {
      icon: Star,
      label: t("badge.cuisine"),
      ariaLabel: t("badge.cuisine"),
    },
  ];

  return (
    <section
      ref={ref}
      id="hero"
      aria-label="Section principale"
      className="relative w-full min-h-[100svh] overflow-hidden bg-[var(--brand-surface)] flex flex-col"
    >
      {/* ══ MOBILE ══ */}
      <div className="flex flex-col h-[100svh] md:hidden">
        <motion.div
          variants={imageReveal}
          initial="hidden"
          animate="visible"
          className="relative w-full shrink-0 overflow-hidden"
          style={{ height: "48svh" }}
          aria-hidden="true"
        >
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={heroImage}
              alt={heroImageAlt}
              fill
              priority
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover object-center"
              quality={85}
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,var(--brand-surface)_140%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--brand-surface)] via-[var(--brand-surface)]/60 to-transparent"
          />
        </motion.div>

        <motion.div
          style={{ opacity: contentOpacity }}
          className="flex flex-col flex-1 px-6 pt-5 pb-7 overflow-hidden"
        >
          <motion.h1
            custom={0.5}
            variants={blurFade}
            initial="hidden"
            animate="visible"
            className="
              font-[family-name:var(--brand-font-heading)]
              text-[var(--brand-text)]
              text-[clamp(3.4rem,15vw,5.5rem)]
              font-semibold tracking-[-0.02em] leading-[0.86]
              mb-4
            "
          >
            Indian
            <br />
            <span className="text-[var(--brand-primary)] italic">Gourmet</span>
          </motion.h1>

          <motion.div
            custom={0.65}
            variants={lineExpand}
            initial="hidden"
            animate="visible"
            style={{ transformOrigin: "left" }}
            aria-hidden="true"
            className="w-10 h-px bg-[var(--brand-primary)]/60 mb-4"
          />

          <motion.p
            custom={0.7}
            variants={blurFade}
            initial="hidden"
            animate="visible"
            className="text-[var(--brand-text-muted)] text-[13px] font-light leading-[1.65] max-w-[28ch] mb-7"
          >
            {t("tagline")}
          </motion.p>

          <motion.div
            custom={0.8}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex gap-2.5 mb-auto"
          >
            <button
              onClick={() => scrollTo("reservation")}
              className="
                flex-1 inline-flex items-center justify-center cursor-pointer
                bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)]
                text-[var(--brand-primary-fg)]
                font-semibold tracking-[0.14em] uppercase text-[10px]
                py-4 rounded-[var(--brand-radius-btn)]
                transition-all duration-300
                hover:shadow-[0_8px_32px_var(--brand-shadow-primary)]
                active:scale-[0.98]
              "
            >
              {t("cta.reserve")}
            </button>
            <button
              onClick={() => scrollTo("menu")}
              className="
                flex-1 inline-flex items-center justify-center cursor-pointer
                bg-transparent text-[var(--brand-text)]
                border border-[var(--brand-border)]
                hover:border-[var(--brand-primary)]/50
                hover:bg-[var(--brand-surface-alt)]
                font-semibold tracking-[0.14em] uppercase text-[10px]
                py-4 rounded-[var(--brand-radius-btn)]
                transition-all duration-300
                active:scale-[0.98]
              "
            >
              {t("cta.menu")}
            </button>
          </motion.div>

          <motion.div
            custom={0.92}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-2 pt-5 border-t border-[var(--brand-border)] mt-6"
            role="list"
          >
            {badges.map((b) => (
              <div
                key={b.label}
                role="listitem"
                aria-label={b.ariaLabel}
                className="
                  inline-flex items-center gap-1.5
                  border border-[var(--brand-border)]
                  bg-[var(--brand-surface-alt)]
                  text-[var(--brand-text-muted)]
                  text-[9px] font-medium tracking-[0.08em]
                  px-3 py-1.5
                  rounded-[var(--brand-radius-btn)]
                "
              >
                <b.icon
                  size={10}
                  className="text-[var(--brand-primary)] shrink-0"
                  aria-hidden="true"
                />
                {b.label}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ══ DESKTOP ══ */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="hidden md:block relative flex-1 h-[100svh]"
      >
        <motion.div
          variants={imageReveal}
          initial="hidden"
          animate="visible"
          className="
            absolute inset-y-0 top-0 right-0
            w-[55%]
            overflow-hidden
          "
          aria-hidden="true"
        >
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={heroImage}
              alt={heroImageAlt}
              fill
              priority
              sizes="55vw"
              className="object-cover object-center"
              quality={92}
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.15)_100%)]"
          />
          {/* <motion.div
            variants={gradientFade}
            initial="hidden"
            animate="visible"
            aria-hidden="true"
            className="
              absolute inset-y-0 left-0 w-[45%]
              bg-gradient-to-r from-[var(--brand-surface)] via-[var(--brand-surface)]/70 to-transparent
              pointer-events-none
            "
          /> */}
          <motion.div
            variants={gradientFade}
            initial="hidden"
            animate="visible"
            aria-hidden="true"
            className="
              absolute inset-x-0 top-0 h-32
              bg-gradient-to-b from-[var(--brand-surface)]/60 to-transparent
              pointer-events-none
            "
          />
        </motion.div>

        <div className="relative h-screen flex flex-col justify-center px-12 lg:px-16 xl:px-20 pr-[48%]">
          <motion.h1
            custom={0.25}
            variants={blurFade}
            initial="hidden"
            animate="visible"
            className="
              font-[family-name:var(--brand-font-heading)]
              text-[var(--brand-text)]
              text-[clamp(4.5rem,9.5vw,9.5rem)]
              font-semibold tracking-[-0.03em] leading-[0.85]
              relative z-10 select-none
            "
          >
            Indian
          </motion.h1>

          <motion.span
            custom={0.38}
            variants={blurFade}
            initial="hidden"
            animate="visible"
            className="
              font-[family-name:var(--brand-font-heading)]
              text-[var(--brand-primary)] italic
              text-[clamp(4.5rem,9.5vw,9.5rem)]
              font-semibold tracking-[-0.03em] leading-[0.85]
              relative z-20 select-none -mt-[0.06em] block
            "
          >
            Gourmet
          </motion.span>

          <motion.div
            custom={0.52}
            variants={lineExpand}
            initial="hidden"
            animate="visible"
            style={{ transformOrigin: "left" }}
            aria-hidden="true"
            className="w-12 h-px bg-[var(--brand-primary)]/60 mt-7 mb-7"
          />

          <motion.div
            custom={0.65}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-4 relative z-10"
          >
            <div className="flex items-center gap-4">
              <span
                className="
                text-[var(--brand-text-muted)]
                text-[11px] lg:text-[12px]
                tracking-[0.3em] uppercase leading-[1.8] shrink-0
              "
              >
                {t("since")}
                <br />
                {t("sinceYear")}
              </span>
              <div
                aria-hidden="true"
                className="w-px h-10 bg-[var(--brand-border)] shrink-0"
              />
              <p
                className="
                text-[var(--brand-text-muted)]
                text-[15px] lg:text-base xl:text-[17px]
                font-light leading-[1.7] max-w-[28ch]
              "
              >
                {t("tagline")}
              </p>
            </div>
          </motion.div>

          <motion.div
            custom={0.82}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-3 mt-10 relative z-10"
          >
            <button
              onClick={() => scrollTo("reservation")}
              className="
                inline-flex items-center justify-center cursor-pointer
                bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)]
                text-[var(--brand-primary-fg)]
                font-semibold tracking-[0.16em] uppercase
                text-[10px] lg:text-[11px]
                px-7 py-3.5 rounded-[var(--brand-radius-btn)]
                transition-all duration-300
                hover:shadow-[0_8px_36px_var(--brand-shadow-primary)]
                hover:-translate-y-px active:scale-[0.98]
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-[var(--brand-primary)]
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[var(--brand-surface)]
              "
            >
              {t("cta.reserve")}
            </button>
            <button
              onClick={() => scrollTo("menu")}
              className="
                inline-flex items-center justify-center cursor-pointer
                bg-transparent hover:bg-[var(--brand-surface-alt)]
                text-[var(--brand-text)]
                border border-[var(--brand-border)]
                hover:border-[var(--brand-primary)]/40
                font-semibold tracking-[0.16em] uppercase
                text-[10px] lg:text-[11px]
                px-7 py-3.5 rounded-[var(--brand-radius-btn)]
                transition-all duration-300
                hover:-translate-y-px active:scale-[0.98]
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-[var(--brand-text)]
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[var(--brand-surface)]
              "
            >
              {t("cta.menu")}
            </button>
          </motion.div>
        </div>

        <motion.div
          custom={1.0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="
            absolute bottom-0 left-0 w-[45%]
            flex items-center
            px-12 lg:px-16 xl:px-20
            py-5 lg:py-6
            border-t border-[var(--brand-border)]
          "
        >
          <div
            className="flex flex-wrap gap-2"
            role="list"
            aria-label={t("since")}
          >
            {badges.map((b) => (
              <div
                key={b.label}
                role="listitem"
                aria-label={b.ariaLabel}
                className="
                  inline-flex items-center gap-2
                  border border-[var(--brand-border)]
                  bg-[var(--brand-surface-alt)]
                  text-[var(--brand-text-muted)]
                  text-[10px] lg:text-[11px] font-medium tracking-[0.07em]
                  px-3.5 py-2 rounded-[var(--brand-radius-btn)]
                  transition-colors duration-200
                  hover:border-[var(--brand-primary)]/30
                  hover:text-[var(--brand-text)]
                "
              >
                <b.icon
                  size={11}
                  className="text-[var(--brand-primary)] shrink-0"
                  aria-hidden="true"
                />
                {b.label}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
