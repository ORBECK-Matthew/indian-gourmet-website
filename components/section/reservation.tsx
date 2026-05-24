// reservation.tsx
"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { Phone, MapPin, Clock, ArrowUpRight, CalendarDays } from "lucide-react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { restaurant } from "@/lib/data";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const DAY_KEYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

const DAY_LABELS: Record<string, string> = {
  monday: "Lun",
  tuesday: "Mar",
  wednesday: "Mer",
  thursday: "Jeu",
  friday: "Ven",
  saturday: "Sam",
  sunday: "Dim",
};

function getTodayKey(): string {
  const keys = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  return keys[new Date().getDay()];
}

// ─── Reveal wrapper ───────────────────────────────────────────────────────────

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
      ? { opacity: 0, x: -36 }
      : direction === "right"
        ? { opacity: 0, x: 36 }
        : { opacity: 0, y: 28 };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Cal.com Tab ──────────────────────────────────────────────────────────────

function CalTab() {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
        // Inherit dark theme to match your design
        theme: "dark",
      });
    })();
  }, []);

  return (
    <div className="w-full" style={{ minHeight: 520 }}>
      <Cal
        namespace="30min"
        calLink="saddy-ali-7kjo7z/30min"
        style={{
          width: "100%",
          height: "100%",
          minHeight: 520,
          overflow: "scroll",
        }}
        config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true" }}
      />
    </div>
  );
}

// ─── Phone Tab ────────────────────────────────────────────────────────────────

function PhoneTab() {
  return (
    <div className="relative flex flex-col items-center justify-center text-center px-8 py-14">
      {/* Pulsing glow rings */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          className="absolute rounded-full border border-[var(--color-primary)]/20"
          initial={{ width: 120, height: 120, opacity: 0 }}
          animate={{
            width: [120, 320 + i * 60],
            height: [120, 320 + i * 60],
            opacity: [0.4, 0],
          }}
          transition={{
            duration: 3,
            delay: i * 0.8,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Icon ring */}
      <div
        className="relative z-10 w-16 h-16 rounded-full border border-[var(--color-primary)]/30
                      bg-[var(--color-primary)]/10 flex items-center justify-center mb-7"
      >
        <Phone
          size={22}
          className="text-[var(--color-primary)]"
          strokeWidth={1.5}
          aria-hidden
        />
      </div>

      <p className="text-white/35 text-[10px] tracking-[0.35em] uppercase font-semibold mb-3 z-10">
        Appelez-nous directement
      </p>

      <a
        href={`tel:${restaurant.contact.phone}`}
        aria-label={`Appeler le restaurant au ${restaurant.contact.phone}`}
        className="relative z-10 font-playfair text-white hover:text-[var(--color-primary)]
                   transition-colors duration-300 leading-none tracking-tight
                   focus-visible:outline-none focus-visible:ring-2
                   focus-visible:ring-[var(--color-primary)] focus-visible:rounded-sm"
        style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
      >
        {restaurant.contact.phone}
      </a>

      <div className="w-12 h-px bg-white/10 my-7 z-10" aria-hidden />

      <motion.a
        href={`tel:${restaurant.contact.phone}`}
        aria-label="Appeler le restaurant pour réserver une table"
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative z-10 inline-flex items-center gap-3
                   bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90
                   text-black font-semibold tracking-[0.15em] uppercase text-sm
                   px-8 py-4 rounded-full
                   shadow-lg shadow-[var(--color-primary)]/20
                   hover:shadow-xl hover:shadow-[var(--color-primary)]/35
                   transition-shadow duration-300
                   focus-visible:outline-none focus-visible:ring-2
                   focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2
                   focus-visible:ring-offset-[#0A0A0A]"
      >
        <Phone size={15} strokeWidth={2.5} aria-hidden />
        Appeler pour réserver
        <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden />
      </motion.a>

      <p className="relative z-10 text-white/20 text-[11px] mt-5 leading-relaxed max-w-[200px]">
        {restaurant.reservation.note
          ? restaurant.reservation.note.split(".")[0] + "."
          : "Réponse garantie dans les 24h."}
      </p>
    </div>
  );
}

// ─── Booking Card (tabbed) ────────────────────────────────────────────────────

type Tab = "calendar" | "phone";

function BookingCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  const [active, setActive] = useState<Tab>("calendar");

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "calendar",
      label: "Réserver en ligne",
      icon: <CalendarDays size={13} strokeWidth={2} />,
    },
    {
      id: "phone",
      label: "Par téléphone",
      icon: <Phone size={13} strokeWidth={2} />,
    },
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-white/[0.03] border border-white/10 rounded-sm overflow-hidden"
    >
      {/* Corner accents */}
      {[
        "top-4 left-4 border-t border-l",
        "top-4 right-4 border-t border-r",
        "bottom-4 left-4 border-b border-l",
        "bottom-4 right-4 border-b border-r",
      ].map((cls) => (
        <span
          key={cls}
          aria-hidden
          className={`absolute w-5 h-5 border-[var(--color-primary)]/30 ${cls}`}
        />
      ))}

      {/* Tab bar */}
      <div
        className="relative flex border-b border-white/[0.07]"
        role="tablist"
        aria-label="Mode de réservation"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active === tab.id}
            aria-controls={`tabpanel-${tab.id}`}
            onClick={() => setActive(tab.id)}
            className={`relative flex-1 flex items-center justify-center gap-2
                        px-4 py-4 text-[11px] font-semibold tracking-[0.2em] uppercase
                        transition-colors duration-200 outline-none
                        focus-visible:ring-2 focus-visible:ring-inset
                        focus-visible:ring-[var(--color-primary)]
                        ${
                          active === tab.id
                            ? "text-[var(--color-primary)]"
                            : "text-white/30 hover:text-white/60"
                        }`}
          >
            {tab.icon}
            {tab.label}
            {/* Active indicator bar */}
            {active === tab.id && (
              <motion.span
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-px bg-[var(--color-primary)]"
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab panels */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          id={`tabpanel-${active}`}
          role="tabpanel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {active === "calendar" ? <CalTab /> : <PhoneTab />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Hours Strip ──────────────────────────────────────────────────────────────

function HoursStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });
  const todayKey = getTodayKey();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-white/[0.07] px-8 md:px-16 py-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center gap-x-1 gap-y-3">
          <div className="flex items-center gap-2 mr-5 shrink-0">
            <Clock
              size={11}
              className="text-[var(--color-primary)]"
              aria-hidden
            />
            <span className="text-[var(--color-primary)] text-[9px] font-semibold tracking-[0.3em] uppercase">
              Horaires
            </span>
          </div>
          <dl className="flex flex-wrap gap-2" aria-label="Horaires par jour">
            {DAY_KEYS.map((key, i) => {
              const hours = restaurant.hours[key];
              const isToday = key === todayKey;
              return (
                <div key={key} className="flex items-center gap-1">
                  <div
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px]
                      transition-colors duration-200
                      ${
                        isToday
                          ? "bg-[var(--color-primary)]/15 border border-[var(--color-primary)]/35"
                          : "bg-white/[0.04] border border-white/[0.07]"
                      }`}
                    aria-current={isToday ? "date" : undefined}
                  >
                    {isToday && (
                      <span
                        className="w-1 h-1 rounded-full bg-[var(--color-primary)] shrink-0"
                        aria-hidden
                      />
                    )}
                    <dt
                      className={`font-medium ${isToday ? "text-[var(--color-primary)]" : "text-white/40"}`}
                    >
                      {DAY_LABELS[key]}
                    </dt>
                    <dd
                      className={`tabular-nums ${
                        isToday
                          ? "text-[var(--color-primary)]/80"
                          : hours
                            ? "text-white/50"
                            : "text-white/20 italic"
                      }`}
                    >
                      {hours ? `${hours.open}–${hours.close}` : "Fermé"}
                    </dd>
                  </div>
                  {i < DAY_KEYS.length - 1 && (
                    <span
                      aria-hidden
                      className="text-white/10 text-xs mx-0.5 hidden sm:inline"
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

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ReservationSection() {
  const { reservation } = restaurant;

  return (
    <section
      id="reservation"
      aria-labelledby="reservation-heading"
      className="relative bg-[#0A0A0A] overflow-hidden"
    >
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 -left-60 w-[700px] h-[700px]
           rounded-full opacity-[0.07]"
        style={{
          background: `radial-gradient(circle, var(--color-primary), transparent 70%)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 -right-40 w-[500px] h-[500px]
           rounded-full opacity-[0.04]"
        style={{
          background: `radial-gradient(circle, var(--color-primary), transparent 70%)`,
        }}
      />

      {/* Noise texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />

      <div className="max-w-7xl mx-auto px-8 md:px-16 py-28 md:py-40">
        {/* Section label */}
        <Reveal className="flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-[var(--color-primary)]" aria-hidden />
          <span className="text-[var(--color-primary)] text-xs font-semibold tracking-[0.3em] uppercase">
            Réservations
          </span>
        </Reveal>

        {/* Two-zone layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — editorial info */}
          <div className="flex flex-col gap-8">
            <Reveal delay={0.05}>
              <h2
                id="reservation-heading"
                className="font-playfair text-white text-4xl sm:text-5xl md:text-6xl
                             font-semibold leading-[1.08] tracking-tight"
              >
                {reservation.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.11}>
              <p className="text-white/50 text-base md:text-lg leading-relaxed font-light max-w-md">
                {reservation.subheading}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="relative">
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex-1 h-px bg-white/[0.07]" aria-hidden />
                  <div
                    className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]/40"
                    aria-hidden
                  />
                  <div className="flex-1 h-px bg-white/[0.07]" aria-hidden />
                </div>

                <div className="flex flex-col gap-5">
                  <a
                    href={`tel:${restaurant.contact.phone}`}
                    className="flex items-center gap-4 text-white/60 hover:text-[var(--color-primary)]
                                transition-colors duration-200 group w-fit
                                focus-visible:outline-none focus-visible:ring-2
                                focus-visible:ring-[var(--color-primary)] focus-visible:rounded-sm"
                    aria-label={`Appeler: ${restaurant.contact.phone}`}
                  >
                    <span
                      className="w-9 h-9 rounded-full border border-white/12 flex items-center
                                     justify-center group-hover:border-[var(--color-primary)]/50
                                     group-hover:bg-[var(--color-primary)]/8 transition-all duration-200 shrink-0"
                    >
                      <Phone size={13} aria-hidden />
                    </span>
                    <span className="text-sm font-medium">
                      {restaurant.contact.phone}
                    </span>
                  </a>

                  <div className="flex items-start gap-4 text-white/35">
                    <span
                      className="w-9 h-9 rounded-full border border-white/8 flex items-center
                                     justify-center shrink-0 mt-0.5"
                    >
                      <MapPin size={13} aria-hidden />
                    </span>
                    <address className="not-italic text-sm leading-relaxed">
                      {restaurant.contact.address}
                    </address>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p
                aria-hidden
                className="select-none pointer-events-none font-playfair font-semibold
                                        leading-none text-white/[0.04] tracking-tight mt-2"
                style={{ fontSize: "clamp(56px, 9vw, 120px)" }}
              >
                {restaurant.meta.name.split(" ").pop()}
              </p>
            </Reveal>
          </div>

          {/* Right — booking card */}
          <div>
            <BookingCard />
          </div>
        </div>
      </div>

      <HoursStrip />
    </section>
  );
}
