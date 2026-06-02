"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Navigation, Clock } from "lucide-react";
import { restaurant } from "@/lib/data";
import { useTranslations } from "next-intl";
import LeafletMap from "../map/map-client";
import Link from "next/link";

// ─── Helpers ──────────────────────────────────────────────────────────────────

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

function getTodayKey(): DayKey {
  return DAY_KEYS[new Date().getDay()];
}

/** Convertit "HH:MM" en minutes depuis minuit */
function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** Vérifie si l'heure actuelle est dans l'une des plages du jour */
function isCurrentlyOpen(): boolean {
  const todayKey = getTodayKey();
  const todayHours = restaurant.hours[todayKey];
  if (!todayHours) return false;

  const nowMinutes = new Date().getHours() * 60 + new Date().getMinutes();

  return todayHours.periods.some(
    ({ open, close }) =>
      nowMinutes >= toMinutes(open) && nowMinutes < toMinutes(close),
  );
}

/** Formate les plages d'un jour en chaîne lisible, ex: "11:00–13:30 · 18:00–22:00" */
function formatPeriods(periods: { open: string; close: string }[]): string {
  return periods.map(({ open, close }) => `${open}–${close}`).join(" · ");
}

// ─── Reveal ───────────────────────────────────────────────────────────────────

function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  const initial =
    direction === "left"
      ? { opacity: 0, x: -32 }
      : direction === "right"
        ? { opacity: 0, x: 32 }
        : { opacity: 0, y: 28 };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Hours table ──────────────────────────────────────────────────────────────

function HoursTable() {
  const t = useTranslations("hoursLocation.hours");
  const todayKey = getTodayKey();

  const entries = DAY_KEYS.map((key) => ({
    key,
    label: t(`days.${key}`),
    hours: restaurant.hours[key],
    isToday: key === todayKey,
  }));

  return (
    <div
      className="flex flex-col divide-y divide-[var(--brand-border)]"
      role="list"
      aria-label={t("ariaLabel")}
    >
      {entries.map(({ key, label, hours, isToday }, i) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            duration: 0.5,
            delay: i * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          role="listitem"
          className={`flex items-center justify-between py-3.5 px-4 -mx-4 rounded-[var(--brand-radius-card)] transition-colors duration-200 ${
            isToday
              ? "bg-[var(--brand-primary)]/10"
              : "hover:bg-[var(--brand-text)]/[0.025]"
          }`}
          aria-current={isToday ? "date" : undefined}
        >
          {/* Jour */}
          <div className="flex items-center gap-3">
            {isToday && (
              <span
                className="relative flex h-1.5 w-1.5 shrink-0"
                aria-hidden="true"
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--brand-primary)] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--brand-primary)]" />
              </span>
            )}
            <span
              className={`text-sm font-medium ${
                isToday
                  ? "text-[var(--brand-primary)]"
                  : hours
                    ? "text-[var(--brand-text)]/70"
                    : "text-[var(--brand-text-muted)]"
              }`}
            >
              {label}
            </span>
          </div>

          {/* Plages horaires */}
          <div className="flex flex-col items-end gap-0.5">
            {hours ? (
              hours.periods.map(({ open, close }, idx) => (
                <span
                  key={idx}
                  className={`text-sm tabular-nums ${
                    isToday
                      ? "text-[var(--brand-primary)] font-semibold"
                      : "text-[var(--brand-text)]/55"
                  }`}
                >
                  {open}–{close}
                </span>
              ))
            ) : (
              <span className="text-[var(--brand-text-muted)] italic text-xs">
                {t("closed")}
              </span>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Hours Strip (ReservationSection) ────────────────────────────────────────
// Remplace le HoursStrip de reservation.tsx

function HoursStrip() {
  const t = useTranslations("reservation.hours");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });
  const todayKey = getTodayKey();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-[var(--brand-border)] px-8 md:px-16 py-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-start gap-x-1 gap-y-3">
          <div className="flex items-center gap-2 mr-5 shrink-0 mt-1">
            <Clock
              size={11}
              className="text-[var(--brand-primary)]"
              aria-hidden
            />
            <span className="text-[var(--brand-primary)] text-[9px] font-semibold tracking-[0.3em] uppercase">
              {t("label")}
            </span>
          </div>

          <dl className="flex flex-wrap gap-2" aria-label={t("ariaLabel")}>
            {(
              [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday",
                "saturday",
                "sunday",
              ] as const
            ).map((key, i, arr) => {
              const hours = restaurant.hours[key];
              const isToday = key === todayKey;
              return (
                <div key={key} className="flex items-start gap-1">
                  <div
                    className={`flex items-start gap-1.5 px-3 py-1.5 rounded-[var(--brand-radius-btn)] text-[10px]
                      transition-colors duration-200
                      ${
                        isToday
                          ? "bg-[var(--brand-primary)]/15 border border-[var(--brand-primary)]/35"
                          : "bg-[var(--brand-text)]/[0.04] border border-[var(--brand-border)]"
                      }`}
                    aria-current={isToday ? "date" : undefined}
                  >
                    {isToday && (
                      <span
                        className="w-1 h-1 rounded-full bg-[var(--brand-primary)] shrink-0 mt-[3px]"
                        aria-hidden
                      />
                    )}
                    <dt
                      className={`font-medium ${isToday ? "text-[var(--brand-primary)]" : "text-[var(--brand-text-muted)]"}`}
                    >
                      {t(`days.${key}`)}
                    </dt>
                    <dd
                      className={`tabular-nums ${
                        isToday
                          ? "text-[var(--brand-primary)]/80"
                          : hours
                            ? "text-[var(--brand-text)]/50"
                            : "text-[var(--brand-text-muted)] italic"
                      }`}
                    >
                      {hours ? formatPeriods(hours.periods) : t("closed")}
                    </dd>
                  </div>
                  {i < arr.length - 1 && (
                    <span
                      aria-hidden
                      className="text-[var(--brand-border)] text-xs mx-0.5 hidden sm:inline mt-1"
                    >
                      ·
                    </span>
                  )}
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Location card ────────────────────────────────────────────────────────────

export function LocationCard() {
  const t = useTranslations("hoursLocation.location");
  const { location, contact } = restaurant;

  return (
    <div className="relative flex flex-col h-full min-h-[480px]">
      <div className="relative flex-1 z-1 rounded-[var(--brand-radius-card)] overflow-hidden border border-[var(--brand-border)] min-h-[280px]">
        <LeafletMap
          lat={location.coordinates.lat}
          lng={location.coordinates.lng}
          name={restaurant.meta.name}
          address={contact.address}
        />
      </div>

      <div className="mt-5 flex flex-col gap-4">
        <p className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-xl font-medium leading-snug">
          {contact.address}
        </p>

        <a
          href={restaurant.location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 w-fit bg-[var(--brand-text)]/5 hover:bg-[var(--brand-primary)]/15 border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/40 text-[var(--brand-text)] hover:text-[var(--brand-primary)] text-sm font-medium tracking-wide px-5 py-2.5 rounded-[var(--brand-radius-btn)] transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] group"
          aria-label={t("directionsLabel")}
        >
          <Navigation
            size={13}
            className="transition-transform duration-200 group-hover:-rotate-12"
            aria-hidden="true"
          />
          {t("directions")}
        </a>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HoursLocationSection() {
  const t = useTranslations("hoursLocation");
  const tHours = useTranslations("hoursLocation.hours");
  const [open] = useState(isCurrentlyOpen());

  return (
    <section
      id="contact"
      aria-labelledby="hours-location-heading"
      className="relative bg-[var(--brand-surface)] overflow-hidden py-28 md:py-40"
    >
      {/* Noise texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-[family-name:var(--brand-font-heading)] font-bold whitespace-nowrap text-[var(--brand-text)]"
        style={{
          fontSize: "clamp(80px, 16vw, 200px)",
          opacity: 0.018,
          letterSpacing: "0.15em",
        }}
      >
        NOUMÉA
      </span>

      <div className="max-w-7xl mx-auto px-5 md:px-8">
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
                id="hours-location-heading"
                className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight"
              >
                {t("heading1")}{" "}
                <em className="not-italic text-[var(--brand-primary)]">
                  {t("headingAccent")}
                </em>
              </h2>
            </Reveal>
          </div>

          {/* Live open/closed status */}
          <Reveal delay={0.12} className="shrink-0">
            <div
              className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[var(--brand-radius-btn)] border text-sm font-medium ${
                open
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  : "border-red-500/25 bg-red-500/8 text-red-400/80"
              }`}
              role="status"
              aria-live="polite"
              aria-label={
                open ? t("status.openLabel") : t("status.closedLabel")
              }
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${open ? "bg-emerald-400" : "bg-red-400"}`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${open ? "bg-emerald-400" : "bg-red-400"}`}
                />
              </span>
              {open ? t("status.open") : t("status.closed")}
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — Hours */}
          <Reveal direction="left" delay={0.05}>
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Clock
                  size={13}
                  className="text-[var(--brand-primary)]"
                  aria-hidden="true"
                />
                <span className="text-[var(--brand-primary)] text-[10px] font-semibold tracking-[0.3em] uppercase">
                  {tHours("title")}
                </span>
              </div>

              <HoursTable />

              <div className="mt-8 pt-6 border-t border-[var(--brand-border)]">
                <p className="text-[var(--brand-text-muted)] text-xs leading-relaxed">
                  {tHours("note")}
                </p>
                <Link
                  href="/#reservation"
                  className="inline-flex items-center gap-3 mt-5 text-[var(--brand-primary)] text-sm font-semibold tracking-[0.2em] uppercase group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-[var(--brand-radius-card)]"
                >
                  {tHours("cta")}
                  <span
                    aria-hidden="true"
                    className="block w-8 h-px bg-[var(--brand-primary)] transition-all duration-300 group-hover:w-14"
                  />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right — Location */}
          <Reveal direction="right" delay={0.1}>
            <LocationCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
