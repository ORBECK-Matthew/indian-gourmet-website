"use client";

import { restaurant } from "@/lib/data";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { currentYear, DAY_KEYS } from "@/lib/constants";
import type { DayKey } from "@/lib/constants";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { DayHours } from "@/lib/types";

export const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  instagram: <FaInstagram size={16} aria-hidden="true" />,
  facebook: <FaFacebook size={16} aria-hidden="true" />,
};

function formatPeriods(day: DayHours, closedLabel: string): string {
  if (!day) return closedLabel;
  return day.periods.map((p) => `${p.open}–${p.close}`).join(" · ");
}

// ─── compressHours reçoit les labels traduits en paramètre ────────────────────

function compressHours(dayShort: Record<DayKey, string>, closedLabel: string) {
  const entries = DAY_KEYS.map((key) => ({
    key,
    short: dayShort[key],
    hours: restaurant.hours[key] as DayHours,
  }));

  const groups: { label: string; value: string }[] = [];
  let i = 0;
  while (i < entries.length) {
    const current = entries[i];
    let j = i + 1;
    while (
      j < entries.length &&
      JSON.stringify(entries[j].hours) === JSON.stringify(current.hours)
    ) {
      j++;
    }
    const label =
      j - i > 1 ? `${current.short} – ${entries[j - 1].short}` : current.short;
    groups.push({
      label,
      value: formatPeriods(current.hours, closedLabel),
    });
    i = j;
  }
  return groups;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Footer() {
  const t = useTranslations("footer");
  const { meta, contact, social } = restaurant;

  // Labels des jours traduits, passés à compressHours
  const dayShort = {
    sunday: t("hours.days.sunday"),
    monday: t("hours.days.monday"),
    tuesday: t("hours.days.tuesday"),
    wednesday: t("hours.days.wednesday"),
    thursday: t("hours.days.thursday"),
    friday: t("hours.days.friday"),
    saturday: t("hours.days.saturday"),
  } satisfies Record<DayKey, string>;

  const hours = compressHours(dayShort, t("hours.closed"));

  const NAV_LINKS = [
    { label: t("nav.links.home"), href: "#hero" },
    { label: t("nav.links.about"), href: "#about" },
    { label: t("nav.links.menu"), href: "#menu" },
    { label: t("nav.links.reservation"), href: "#reservation" },
    { label: t("nav.links.testimonials"), href: "#testimonials" },
    { label: t("nav.links.contact"), href: "#contact" },
  ];

  return (
    <footer
      role="contentinfo"
      aria-label={t("ariaLabel")}
      className="relative bg-[var(--brand-surface)] overflow-hidden border-t border-[var(--brand-border)]"
    >
      {/* ── Typographic masthead ── */}
      <div className="relative border-b border-[var(--brand-border)] overflow-hidden py-12 md:py-16">
        <p
          aria-hidden="true"
          className="pointer-events-none select-none font-[family-name:var(--brand-font-heading)] font-semibold text-center whitespace-nowrap leading-none"
          style={{
            fontSize: "clamp(64px, 13vw, 180px)",
            color: "transparent",
            WebkitTextStroke:
              "1px color-mix(in oklch, var(--brand-text) 7%, transparent)",
            letterSpacing: "0.04em",
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-5">
          <div
            className="w-8 h-px bg-[var(--brand-primary)]"
            aria-hidden="true"
          />
          <p className="text-[var(--brand-text-muted)] text-xs md:text-sm tracking-[0.3em] uppercase text-center font-light max-w-xs">
            {t("tagline")}
          </p>
          <div
            className="w-8 h-px bg-[var(--brand-primary)]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            <Link
              href="/"
              className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-2xl font-semibold tracking-wide hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-[var(--brand-radius-card)] w-fit"
              aria-label={t("nav.ariaHome", { name: meta.name })}
            >
              {meta.name}
            </Link>
            <p className="text-[var(--brand-text-muted)] text-sm leading-relaxed font-light">
              {t("description")}
            </p>
            <div
              className="flex items-center gap-3 mt-1"
              role="list"
              aria-label={t("social.ariaLabel")}
            >
              {Object.entries(social).map(([platform, url]) =>
                SOCIAL_ICONS[platform] ? (
                  <div key={platform} role="listitem">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("social.followUs", { platform })}
                      className="w-9 h-9 rounded-full border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-text-muted)] hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)]/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                    >
                      {SOCIAL_ICONS[platform]}
                    </a>
                  </div>
                ) : null,
              )}
            </div>
          </div>

          {/* Column 2 — Navigation */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[var(--brand-primary)] text-[10px] font-semibold tracking-[0.3em] uppercase mb-1">
              {t("nav.title")}
            </h3>
            <nav aria-label={t("nav.ariaLabel")}>
              <ul className="flex flex-col gap-3" role="list">
                {NAV_LINKS.map((link) => (
                  <li key={link.href} role="listitem">
                    <Link
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .querySelector(link.href)
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-[var(--brand-text-muted)] hover:text-[var(--brand-text)] text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:text-[var(--brand-primary)] focus-visible:underline"
                    >
                      {link.label} {/* ← traduit via NAV_LINKS[] */}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3 — Hours */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[var(--brand-primary)] text-[10px] font-semibold tracking-[0.3em] uppercase mb-1">
              {t("hours.title")}
            </h3>
            <dl
              className="flex flex-col gap-2.5"
              aria-label={t("hours.ariaLabel")}
            >
              {hours.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4"
                >
                  <dt className="text-[var(--brand-text-muted)] text-xs shrink-0">
                    {label}
                  </dt>
                  <dd className="text-[var(--brand-text)]/60 text-xs tabular-nums text-right">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Column 4 — Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[var(--brand-primary)] text-[10px] font-semibold tracking-[0.3em] uppercase mb-1">
              {t("contact.title")}
            </h3>
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-[10px] text-[var(--brand-text-muted)] tracking-widest uppercase mb-1">
                  {t("contact.phone")}
                </p>
                <a
                  href={`tel:${contact.phoneBtn}`}
                  className="text-[var(--brand-text)]/60 hover:text-[var(--brand-primary)] text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                >
                  {contact.phone}
                </a>
              </div>
              <div>
                <p className="text-[10px] text-[var(--brand-text-muted)] tracking-widest uppercase mb-1">
                  {t("contact.address")}
                </p>
                <address className="not-italic text-[var(--brand-text)]/50 text-xs leading-relaxed">
                  {contact.address}
                </address>
              </div>
              <Link
                href="/#reservation"
                className="inline-flex items-center justify-center mt-2 bg-[var(--brand-primary)]/10 hover:bg-[var(--brand-primary)]/20 border border-[var(--brand-primary)]/25 hover:border-[var(--brand-primary)]/50 text-[var(--brand-primary)] text-xs font-semibold tracking-[0.2em] uppercase px-5 py-2.5 rounded-[var(--brand-radius-btn)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] w-fit"
              >
                {t("contact.cta")}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-[var(--brand-border)]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 order-2 sm:order-1">
            <span className="text-[var(--brand-text-muted)] text-xs">
              © {currentYear} {meta.name}
            </span>
            <span
              className="text-[var(--brand-border)] text-xs"
              aria-hidden="true"
            >
              ·
            </span>
            <span className="text-[var(--brand-text-muted)] text-xs">
              {t("bottom.rights")}
            </span>
          </div>

          <div
            className="flex items-center gap-2 order-1 sm:order-2"
            aria-hidden="true"
          >
            <div className="w-6 h-px bg-[var(--brand-primary)]/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]/40" />
            <div className="w-6 h-px bg-[var(--brand-primary)]/30" />
          </div>

          <div className="flex items-center gap-4 order-3">
            <Link
              href="/mentions-legales"
              className="text-[var(--brand-text-muted)] hover:text-[var(--brand-text)]/50 text-xs transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
            >
              {t("bottom.legal")}
            </Link>
            <span
              className="text-[var(--brand-border)] text-xs"
              aria-hidden="true"
            >
              ·
            </span>
            <Link
              href="/politique-confidentialite"
              className="text-[var(--brand-text-muted)] hover:text-[var(--brand-text)]/50 text-xs transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
            >
              {t("bottom.privacy")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
