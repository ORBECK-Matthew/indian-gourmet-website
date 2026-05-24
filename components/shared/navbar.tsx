"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { motion } from "motion/react";
import { restaurant } from "@/lib/data";
import { MobileNav } from "./mobile-nav";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Réserver", href: "#reservation" },
  { label: "Avis", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-[var(--brand-secondary)]/75 backdrop-blur-md border-b border-[var(--brand-border)] py-3"
          : "bg-transparent py-5",
      )}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-6">

        {/* Logo / Name */}
        <Link
          href="/#hero"
          className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-xl md:text-2xl tracking-wide hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-sm"
          aria-label={`${restaurant.meta.name} — Retour à l'accueil`}
        >
          {restaurant.meta.name}
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Navigation principale"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--brand-text-muted)] hover:text-[var(--brand-text)] text-sm font-medium tracking-wider uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:rounded-sm"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector(link.href)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {link.label}
            </a>
          ))}

          {/* CTA */}
          <a
            href={`tel:${restaurant.contact.phone}`}
            className="inline-flex items-center gap-2 bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-[var(--brand-primary-fg)] text-sm font-semibold tracking-wider uppercase px-5 py-2.5 rounded-[var(--brand-radius-btn)] transition-all duration-200 hover:shadow-[0_4px_24px_var(--brand-shadow-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand-secondary)]"
            aria-label={`Appeler le restaurant: ${restaurant.contact.phone}`}
          >
            <Phone size={14} strokeWidth={2.5} aria-hidden="true" />
            Appeler
          </a>
        </nav>

        {/* Mobile: phone + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href={`tel:${restaurant.contact.phone}`}
            className="inline-flex items-center gap-1.5 bg-[var(--brand-primary)] text-[var(--brand-primary-fg)] text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-[var(--brand-radius-btn)]"
            aria-label="Appeler le restaurant"
          >
            <Phone size={12} strokeWidth={2.5} aria-hidden="true" />
            Appeler
          </a>
          <MobileNav
            links={NAV_LINKS}
            open={mobileOpen}
            onOpenChange={setMobileOpen}
          />
        </div>
      </div>
    </motion.header>
  );
}