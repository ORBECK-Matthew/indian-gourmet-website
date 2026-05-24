"use client";
import Link from "next/link";
import { FaFacebook, FaInstagram } from "react-icons/fa";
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

const DAY_SHORT: Record<DayKey, string> = {
  sunday: "Dim",
  monday: "Lun",
  tuesday: "Mar",
  wednesday: "Mer",
  thursday: "Jeu",
  friday: "Ven",
  saturday: "Sam",
};

function compressHours() {
  // Group consecutive days with same hours into ranges
  const entries = (Object.keys(DAY_SHORT) as DayKey[]).map((key) => ({
    key,
    short: DAY_SHORT[key],
    hours: restaurant.hours[key],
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
      value: current.hours
        ? `${current.hours.open}–${current.hours.close}`
        : "Fermé",
    });
    i = j;
  }
  return groups;
}

const NAV_LINKS = [
  { label: "Accueil", href: "#hero" },
  { label: "À propos", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Réservation", href: "#reservation" },
  { label: "Témoignages", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  instagram: <FaInstagram size={16} aria-hidden="true" />,
  facebook: <FaFacebook size={16} aria-hidden="true" />,
};

const currentYear = new Date().getFullYear();

// ─── Component ────────────────────────────────────────────────────────────────

export default function Footer() {
  const hours = compressHours();
  const { meta, contact, social } = restaurant;

  return (
    <footer
      role="contentinfo"
      aria-label="Pied de page"
      className="relative bg-[#030303] overflow-hidden border-t border-white/[0.06]"
    >
      {/* ── Typographic masthead ── */}
      <div className="relative border-b border-white/[0.06] overflow-hidden py-12 md:py-16">
        {/* Giant name — bleeds off edges */}
        <p
          aria-hidden="true"
          className="pointer-events-none select-none font-playfair font-semibold text-center whitespace-nowrap leading-none"
          style={{
            fontSize: "clamp(64px, 13vw, 180px)",
            color: "transparent",
            WebkitTextStroke: "1px rgba(255,255,255,0.07)",
            letterSpacing: "0.04em",
          }}
        >
          {meta.name}
        </p>

        {/* Centered tagline overlaid */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-5">
          <div
            className="w-8 h-px bg-[var(--color-primary)]"
            aria-hidden="true"
          />
          <p className="text-white/50 text-xs md:text-sm tracking-[0.3em] uppercase text-center font-light max-w-xs">
            {meta.tagline}
          </p>
          <div
            className="w-8 h-px bg-[var(--color-primary)]"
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
              className="font-playfair text-white text-2xl font-semibold tracking-wide hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-sm w-fit"
              aria-label={`${meta.name} — Retour à l'accueil`}
            >
              {meta.name}
            </Link>
            <p className="text-white/35 text-sm leading-relaxed font-light">
              {meta.description}
            </p>
            {/* Social links */}
            <div
              className="flex items-center gap-3 mt-1"
              role="list"
              aria-label="Réseaux sociaux"
            >
              {Object.entries(social).map(([platform, url]) =>
                SOCIAL_ICONS[platform] ? (
                  <div key={platform} role="listitem">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Suivez-nous sur ${platform}`}
                      className="w-9 h-9 rounded-full border border-white/12 flex items-center justify-center text-white/40 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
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
            <h3 className="text-[var(--color-primary)] text-[10px] font-semibold tracking-[0.3em] uppercase mb-1">
              Navigation
            </h3>
            <nav aria-label="Navigation secondaire">
              <ul className="flex flex-col gap-3" role="list">
                {NAV_LINKS.map((link) => (
                  <li key={link.href} role="listitem">
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .querySelector(link.href)
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-white/45 hover:text-white text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:text-[var(--color-primary)] focus-visible:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3 — Hours */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[var(--color-primary)] text-[10px] font-semibold tracking-[0.3em] uppercase mb-1">
              Horaires
            </h3>
            <dl className="flex flex-col gap-2.5" aria-label="Horaires résumés">
              {hours.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4"
                >
                  <dt className="text-white/40 text-xs shrink-0">{label}</dt>
                  <dd className="text-white/60 text-xs tabular-nums text-right">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Column 4 — Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[var(--color-primary)] text-[10px] font-semibold tracking-[0.3em] uppercase mb-1">
              Contact
            </h3>
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-[10px] text-white/25 tracking-widest uppercase mb-1">
                  Téléphone
                </p>
                <a
                  href={`tel:${contact.phone}`}
                  className="text-white/60 hover:text-[var(--color-primary)] text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                >
                  {contact.phone}
                </a>
              </div>
              <div>
                <p className="text-[10px] text-white/25 tracking-widest uppercase mb-1">
                  Adresse
                </p>
                <address className="not-italic text-white/50 text-xs leading-relaxed">
                  {contact.address}
                </address>
              </div>
              <a
                href="#reservation"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#reservation")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center mt-2 bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20 border border-[var(--color-primary)]/25 hover:border-[var(--color-primary)]/50 text-[var(--color-primary)] text-xs font-semibold tracking-[0.2em] uppercase px-5 py-2.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] w-fit"
              >
                Réserver
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Ornamental divider element */}
          <div className="flex items-center gap-3 order-2 sm:order-1">
            <span className="text-white/20 text-xs">
              © {currentYear} {meta.name}
            </span>
            <span className="text-white/10 text-xs" aria-hidden="true">
              ·
            </span>
            <span className="text-white/20 text-xs">Tous droits réservés</span>
          </div>

          {/* Center ornament */}
          <div
            className="flex items-center gap-2 order-1 sm:order-2"
            aria-hidden="true"
          >
            <div className="w-6 h-px bg-[var(--color-primary)]/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]/40" />
            <div className="w-6 h-px bg-[var(--color-primary)]/30" />
          </div>

          <div className="flex items-center gap-4 order-3">
            <a
              href="#"
              className="text-white/20 hover:text-white/50 text-xs transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
            >
              Mentions légales
            </a>
            <span className="text-white/10 text-xs" aria-hidden="true">
              ·
            </span>
            <a
              href="#"
              className="text-white/20 hover:text-white/50 text-xs transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
            >
              Confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
