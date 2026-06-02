"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
// import Cal, { getCalApi } from "@calcom/embed-react";
// ↑ Cal.com désactivé — réservation via Messenger Facebook.
//   Pour réactiver : installer @calcom/embed-react, décommenter cet import
//   ainsi que la fonction CalTab ci-dessous, puis remplacer MessengerTab par
//   CalTab dans tabs[] et dans le rendu conditionnel de BookingCard.
import { restaurant } from "@/lib/data";
import { useTranslations } from "next-intl";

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

// ─── Cal.com Tab (désactivé) ──────────────────────────────────────────────────
//
// function CalTab() {
//   useEffect(() => {
//     (async () => {
//       const cal = await getCalApi({ namespace: "30min" });
//       cal("ui", {
//         hideEventTypeDetails: false,
//         layout: "month_view",
//         theme: "dark",
//       });
//     })();
//   }, []);
//
//   return (
//     <div className="w-full" style={{ minHeight: 520 }}>
//       <Cal
//         namespace="30min"
//         calLink="saddy-ali-7kjo7z/30min"
//         style={{
//           width: "100%",
//           height: "100%",
//           minHeight: 520,
//           overflow: "scroll",
//         }}
//         config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true" }}
//       />
//     </div>
//   );
// }

// ─── Messenger Tab ────────────────────────────────────────────────────────────

const FB_PAGE_URL = "https://m.me/IndianGourmetNC"; // ← adapter si besoin

function MessengerTab() {
  const t = useTranslations("reservation.messenger");

  return (
    <div className="relative flex flex-col items-center justify-center text-center px-8 py-14">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          className="absolute rounded-full border border-[var(--brand-primary)]/20"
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

      <div className="relative z-10 w-16 h-16 rounded-full border border-[var(--brand-primary)]/30 bg-[var(--brand-primary)]/10 flex items-center justify-center mb-7">
        <MessageCircle
          size={22}
          className="text-[var(--brand-primary)]"
          strokeWidth={1.5}
          aria-hidden
        />
      </div>

      <p className="text-[var(--brand-text-muted)] text-[10px] tracking-[0.35em] uppercase font-semibold mb-3 z-10">
        {t("label")}
      </p>

      <p className="relative z-10 text-[var(--brand-text)]/80 text-sm leading-relaxed max-w-xs mb-7">
        {t("instructions")}
      </p>

      <div
        className="w-12 h-px bg-[var(--brand-border)] my-1 z-10"
        aria-hidden
      />

      <motion.a
        href={FB_PAGE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("ctaLabel")}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative z-10 inline-flex items-center gap-3 mt-7
                   bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)]
                   text-[var(--brand-primary-fg)] font-semibold tracking-[0.15em] uppercase text-sm
                   px-8 py-4 rounded-[var(--brand-radius-btn)]
                   shadow-lg shadow-[var(--brand-shadow-primary)]
                   hover:shadow-xl hover:shadow-[var(--brand-shadow-primary)]
                   transition-shadow duration-300
                   focus-visible:outline-none focus-visible:ring-2
                   focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2
                   focus-visible:ring-offset-[var(--brand-surface)]"
      >
        <MessageCircle size={15} strokeWidth={2.5} aria-hidden />
        {t("cta")}
        <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden />
      </motion.a>
    </div>
  );
}

// ─── Phone Tab ────────────────────────────────────────────────────────────────

function PhoneTab() {
  const t = useTranslations("reservation.phone");

  return (
    <div className="relative flex flex-col items-center justify-center text-center px-8 py-14">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          className="absolute rounded-full border border-[var(--brand-primary)]/20"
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

      <div className="relative z-10 w-16 h-16 rounded-full border border-[var(--brand-primary)]/30 bg-[var(--brand-primary)]/10 flex items-center justify-center mb-7">
        <Phone
          size={22}
          className="text-[var(--brand-primary)]"
          strokeWidth={1.5}
          aria-hidden
        />
      </div>

      <p className="text-[var(--brand-text-muted)] text-[10px] tracking-[0.35em] uppercase font-semibold mb-3 z-10">
        {t("callUs")}
      </p>

      <a
        href={`tel:${restaurant.contact.phoneBtn}`}
        aria-label={t("callLabel", { phone: restaurant.contact.phone })}
        className="relative z-10 font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)]
                   hover:text-[var(--brand-primary)] transition-colors duration-300 leading-none
                   tracking-tight focus-visible:outline-none focus-visible:ring-2
                   focus-visible:ring-[var(--brand-primary)] focus-visible:rounded-[var(--brand-radius-card)]"
        style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
      >
        {restaurant.contact.phone}
      </a>

      <div
        className="w-12 h-px bg-[var(--brand-border)] my-7 z-10"
        aria-hidden
      />

      <motion.a
        href={`tel:${restaurant.contact.phoneBtn}`}
        aria-label={t("ctaLabel")}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative z-10 inline-flex items-center gap-3
                   bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)]
                   text-[var(--brand-primary-fg)] font-semibold tracking-[0.15em] uppercase text-sm
                   px-8 py-4 rounded-[var(--brand-radius-btn)]
                   shadow-lg shadow-[var(--brand-shadow-primary)]
                   hover:shadow-xl hover:shadow-[var(--brand-shadow-primary)]
                   transition-shadow duration-300
                   focus-visible:outline-none focus-visible:ring-2
                   focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2
                   focus-visible:ring-offset-[var(--brand-surface)]"
      >
        <Phone size={15} strokeWidth={2.5} aria-hidden />
        {t("cta")}
        <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden />
      </motion.a>

      <p className="relative z-10 text-[var(--brand-text-muted)] text-[11px] mt-5 leading-relaxed max-w-[200px]">
        {restaurant.reservation.note
          ? restaurant.reservation.note.split(".")[0] + "."
          : ""}
      </p>
    </div>
  );
}

// ─── Booking Card ─────────────────────────────────────────────────────────────

type Tab = "messenger" | "phone";

function BookingCard() {
  const t = useTranslations("reservation");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  const [active, setActive] = useState<Tab>("messenger");

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "messenger",
      label: t("tabs.messenger"),
      icon: <MessageCircle size={13} strokeWidth={2} />,
    },
    {
      id: "phone",
      label: t("tabs.phone"),
      icon: <Phone size={13} strokeWidth={2} />,
    },
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-[var(--brand-text)]/[0.03] border border-[var(--brand-border)] rounded-[var(--brand-radius-card)] overflow-hidden"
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
          className={`absolute w-5 h-5 border-[var(--brand-primary)]/30 ${cls}`}
        />
      ))}

      {/* Tab bar */}
      <div
        className="relative flex border-b border-[var(--brand-border)]"
        role="tablist"
        aria-label={t("tabsLabel")}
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
                        focus-visible:ring-[var(--brand-primary)]
                        ${
                          active === tab.id
                            ? "text-[var(--brand-primary)]"
                            : "text-[var(--brand-text-muted)] hover:text-[var(--brand-text)]/60"
                        }`}
          >
            {tab.icon}
            {tab.label}
            {active === tab.id && (
              <motion.span
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-px bg-[var(--brand-primary)]"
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
          {active === "messenger" ? <MessengerTab /> : <PhoneTab />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Hours Strip ──────────────────────────────────────────────────────────────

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
        <div className="flex flex-wrap items-center gap-x-1 gap-y-3">
          <div className="flex items-center gap-2 mr-5 shrink-0">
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
            {DAY_KEYS.map((key, i) => {
              const hours = restaurant.hours[key];
              const isToday = key === todayKey;
              return (
                <div key={key} className="flex items-center gap-1">
                  <div
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--brand-radius-btn)] text-[10px]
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
                        className="w-1 h-1 rounded-full bg-[var(--brand-primary)] shrink-0"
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
                      {hours ? `${hours.open}–${hours.close}` : t("closed")}
                    </dd>
                  </div>
                  {i < DAY_KEYS.length - 1 && (
                    <span
                      aria-hidden
                      className="text-[var(--brand-border)] text-xs mx-0.5 hidden sm:inline"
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
  const t = useTranslations("reservation");

  return (
    <section
      id="reservation"
      aria-labelledby="reservation-heading"
      className="relative bg-[var(--brand-surface)] overflow-hidden"
    >
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 -left-60 w-[700px] h-[700px] rounded-full opacity-[0.07]"
        style={{
          background: `radial-gradient(circle, var(--brand-primary), transparent 70%)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.04]"
        style={{
          background: `radial-gradient(circle, var(--brand-primary), transparent 70%)`,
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
          <div className="w-8 h-px bg-[var(--brand-primary)]" aria-hidden />
          <span className="text-[var(--brand-primary)] text-xs font-semibold tracking-[0.3em] uppercase">
            {t("label")}
          </span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — editorial info */}
          <div className="flex flex-col gap-8">
            <Reveal delay={0.05}>
              <h2
                id="reservation-heading"
                className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)]
                           text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight"
              >
                {t("heading")}
              </h2>
            </Reveal>

            <Reveal delay={0.11}>
              <p className="text-[var(--brand-text-muted)] text-base md:text-lg leading-relaxed font-light max-w-md">
                {t("subheading")}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="relative">
                <div className="flex items-center gap-4 mb-8">
                  <div
                    className="flex-1 h-px bg-[var(--brand-border)]"
                    aria-hidden
                  />
                  <div
                    className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]/40"
                    aria-hidden
                  />
                  <div
                    className="flex-1 h-px bg-[var(--brand-border)]"
                    aria-hidden
                  />
                </div>

                <div className="flex flex-col gap-5">
                  <a
                    href={`tel:${restaurant.contact.phoneBtn}`}
                    className="flex items-center gap-4 text-[var(--brand-text-muted)] hover:text-[var(--brand-primary)]
                               transition-colors duration-200 group w-fit
                               focus-visible:outline-none focus-visible:ring-2
                               focus-visible:ring-[var(--brand-primary)] focus-visible:rounded-[var(--brand-radius-card)]"
                    aria-label={t("address.ariaLabel", {
                      phone: restaurant.contact.phone,
                    })}
                  >
                    <span
                      className="w-9 h-9 rounded-full border border-[var(--brand-border)] flex items-center
                                     justify-center group-hover:border-[var(--brand-primary)]/50
                                     group-hover:bg-[var(--brand-primary)]/8 transition-all duration-200 shrink-0"
                    >
                      <Phone size={13} aria-hidden />
                    </span>
                    <span className="text-sm font-medium">
                      {restaurant.contact.phone}
                    </span>
                  </a>

                  <div className="flex items-start gap-4 text-[var(--brand-text-muted)]">
                    <span
                      className="w-9 h-9 rounded-full border border-[var(--brand-border)] flex items-center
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

            {/* Watermark */}
            <Reveal delay={0.2}>
              <p
                aria-hidden
                className="select-none pointer-events-none font-[family-name:var(--brand-font-heading)]
                           font-semibold leading-none text-[var(--brand-text)]/[0.04] tracking-tight mt-2"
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
