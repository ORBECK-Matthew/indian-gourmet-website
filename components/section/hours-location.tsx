"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "motion/react";
import { MapPin, Navigation, Car, Clock } from "lucide-react";
import { restaurant } from "@/lib/data";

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

const DAY_LABELS: Record<DayKey, string> = {
  sunday: "Dimanche",
  monday: "Lundi",
  tuesday: "Mardi",
  wednesday: "Mercredi",
  thursday: "Jeudi",
  friday: "Vendredi",
  saturday: "Samedi",
};

function getTodayKey(): DayKey {
  return DAY_KEYS[new Date().getDay()];
}

function isCurrentlyOpen(): boolean {
  const todayKey = getTodayKey();
  const todayHours = restaurant.hours[todayKey];
  if (!todayHours) return false;

  const now = new Date();
  const [openH, openM] = todayHours.open.split(":").map(Number);
  const [closeH, closeM] = todayHours.close.split(":").map(Number);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  return nowMinutes >= openH * 60 + openM && nowMinutes < closeH * 60 + closeM;
}

function formatCoords(lat: number, lng: number): string {
  const latDir = lat >= 0 ? "N" : "S";
  const lngDir = lng >= 0 ? "E" : "O";
  return `${Math.abs(lat).toFixed(4)}° ${latDir}  ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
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
  const todayKey = getTodayKey();
  const entries = (Object.keys(DAY_LABELS) as DayKey[]).map((key) => ({
    key,
    label: DAY_LABELS[key],
    hours: restaurant.hours[key],
    isToday: key === todayKey,
  }));

  return (
    <div
      className="flex flex-col divide-y divide-[var(--brand-border)]"
      role="list"
      aria-label="Horaires d'ouverture"
    >
      {entries.map(({ key, label, hours, isToday }, i) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          role="listitem"
          className={`flex items-center justify-between py-3.5 px-4 -mx-4 rounded-[var(--brand-radius-card)] transition-colors duration-200 ${
            isToday
              ? "bg-[var(--brand-primary)]/10"
              : "hover:bg-[var(--brand-text)]/[0.025]"
          }`}
          aria-current={isToday ? "date" : undefined}
        >
          <div className="flex items-center gap-3">
            {/* Today indicator dot */}
            {isToday && (
              <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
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
          <span
            className={`text-sm tabular-nums ${
              isToday
                ? "text-[var(--brand-primary)] font-semibold"
                : hours
                  ? "text-[var(--brand-text)]/55"
                  : "text-[var(--brand-text-muted)] italic text-xs"
            }`}
          >
            {hours ? `${hours.open} – ${hours.close}` : "Fermé"}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Location card ────────────────────────────────────────────────────────────

function LocationCard() {
  const { location, contact } = restaurant;
  const coords = formatCoords(location.coordinates.lat, location.coordinates.lng);

  return (
    <div className="relative flex flex-col h-full min-h-[480px]">
      {/* Map placeholder */}
      <div className="relative flex-1 rounded-[var(--brand-radius-card)] overflow-hidden bg-[var(--brand-surface)] border border-[var(--brand-border)] min-h-[280px]">
        {/* Simulated map grid lines */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-[0.08]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Radial glow at pin location */}
        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-64 h-64 rounded-full opacity-20"
            style={{ background: `radial-gradient(circle, var(--brand-primary), transparent 70%)` }}
          />
        </div>

        {/* Concentric rings */}
        {[80, 140, 200].map((size) => (
          <div
            key={size}
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--brand-primary)]/20"
            style={{ width: size, height: size }}
          />
        ))}

        {/* Pin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full" aria-hidden="true">
          <div className="relative flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-[var(--brand-primary)] flex items-center justify-center shadow-lg shadow-[var(--brand-shadow-primary)]">
              <MapPin size={16} className="text-[var(--brand-primary-fg)]" strokeWidth={2.5} />
            </div>
            <div className="w-0.5 h-4 bg-[var(--brand-primary)]/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]/40" />
          </div>
        </div>

        {/* Coordinates badge — top left */}
        <div className="absolute top-4 left-4 bg-[var(--brand-secondary)]/70 backdrop-blur-sm border border-[var(--brand-border)] rounded-[var(--brand-radius-card)] px-3 py-1.5">
          <p className="font-mono text-[10px] text-[var(--brand-text-muted)] tracking-wider">
            {coords}
          </p>
        </div>

        {/* Neighborhood badge — top right */}
        <div className="absolute top-4 right-4 bg-[var(--brand-primary)]/15 border border-[var(--brand-primary)]/30 rounded-[var(--brand-radius-btn)] px-3 py-1">
          <p className="text-[10px] text-[var(--brand-primary)] font-semibold tracking-widest uppercase">
            {location.neighborhood}
          </p>
        </div>
      </div>

      {/* Info panel below map */}
      <div className="mt-5 flex flex-col gap-4">
        <div>
          <p className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-xl font-medium leading-snug">
            {contact.address}
          </p>
        </div>

        <div className="flex items-start gap-2 text-[var(--brand-text-muted)]">
          <Car size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-xs leading-relaxed">{location.parkingNote}</p>
        </div>

        <a
          href={location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 w-fit bg-[var(--brand-text)]/5 hover:bg-[var(--brand-primary)]/15 border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/40 text-[var(--brand-text)] hover:text-[var(--brand-primary)] text-sm font-medium tracking-wide px-5 py-2.5 rounded-[var(--brand-radius-btn)] transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] group"
          aria-label="Ouvrir l'itinéraire dans Google Maps"
        >
          <Navigation
            size={13}
            className="transition-transform duration-200 group-hover:-rotate-12"
            aria-hidden="true"
          />
          Obtenir l&apos;itinéraire
        </a>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HoursLocationSection() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(isCurrentlyOpen());
  }, []);

  return (
    <section
      id="contact"
      aria-labelledby="hours-location-heading"
      className="relative bg-[var(--brand-surface)] overflow-hidden py-28 md:py-40"
    >
      {/* Subtle noise texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />

      {/* City watermark */}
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
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <div>
            <Reveal className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-[var(--brand-primary)]" aria-hidden="true" />
              <span className="text-[var(--brand-primary)] text-xs font-semibold tracking-[0.3em] uppercase">
                Horaires & Accès
              </span>
            </Reveal>

            <Reveal delay={0.07}>
              <h2
                id="hours-location-heading"
                className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight"
              >
                Nous trouver,{" "}
                <em className="not-italic text-[var(--brand-primary)]">
                  nous rejoindre.
                </em>
              </h2>
            </Reveal>
          </div>

          {/* Live open/closed status — conservé tel quel, sémantique métier */}
          <Reveal delay={0.12} className="shrink-0">
            <div
              className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[var(--brand-radius-btn)] border text-sm font-medium ${
                open
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  : "border-red-500/25 bg-red-500/8 text-red-400/80"
              }`}
              role="status"
              aria-live="polite"
              aria-label={open ? "Restaurant actuellement ouvert" : "Restaurant actuellement fermé"}
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    open ? "bg-emerald-400" : "bg-red-400"
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    open ? "bg-emerald-400" : "bg-red-400"
                  }`}
                />
              </span>
              {open ? "Ouvert maintenant" : "Fermé actuellement"}
            </div>
          </Reveal>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left — Hours */}
          <Reveal direction="left" delay={0.05}>
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Clock size={13} className="text-[var(--brand-primary)]" aria-hidden="true" />
                <span className="text-[var(--brand-primary)] text-[10px] font-semibold tracking-[0.3em] uppercase">
                  Heures d&apos;ouverture
                </span>
              </div>
              <HoursTable />

              {/* Separator + note */}
              <div className="mt-8 pt-6 border-t border-[var(--brand-border)]">
                <p className="text-[var(--brand-text-muted)] text-xs leading-relaxed">
                  Les horaires peuvent varier lors des jours fériés et événements
                  spéciaux. Nous vous recommandons de réserver à l&apos;avance.
                </p>
                <a
                  href="#reservation"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#reservation")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-3 mt-5 text-[var(--brand-primary)] text-sm font-semibold tracking-[0.2em] uppercase group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-[var(--brand-radius-card)]"
                >
                  Réserver une table
                  <span
                    aria-hidden="true"
                    className="block w-8 h-px bg-[var(--brand-primary)] transition-all duration-300 group-hover:w-14"
                  />
                </a>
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
