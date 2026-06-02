"use client";

import { useEffect, useState, useCallback } from "react";
import { Phone } from "lucide-react";
import { motion } from "motion/react";
import { restaurant } from "@/lib/data";
import { MobileNav } from "./mobile-nav";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { SmartLink } from "@/components/shared/smart-link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();

  // Avec i18n, /menu devient /fr/menu ou /en/menu — on compare sans le préfixe locale
  const forceScrolled = pathname === "/menu";

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const NAV_LINKS = [
    { label: t("menu"), href: "/#menu" },
    { label: t("reserve"), href: "/#reservation" },
    { label: t("reviews"), href: "/#testimonials" },
    { label: t("contact"), href: "/#contact" },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-[9999] transition-all duration-500",
        scrolled || forceScrolled
          ? "bg-[var(--brand-secondary)]/75 backdrop-blur-md border-b border-[var(--brand-border)] py-3"
          : "bg-transparent py-5",
      )}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-6">
        {/* Logo */}
        <SmartLink
          href="/#hero"
          className="hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-sm"
          aria-label={`${restaurant.meta.name} — ${locale === "fr" ? "Retour à l'accueil" : "Back to home"}`}
        >
          <Image
            src={restaurant.meta.image}
            alt={restaurant.meta.imageAlt}
            width={120}
            height={120}
            priority
          />
        </SmartLink>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label={
            locale === "fr" ? "Navigation principale" : "Main navigation"
          }
        >
          {NAV_LINKS.map((link) => (
            <SmartLink
              key={link.href}
              href={link.href}
              className="text-[var(--brand-text)] hover:text-[var(--brand-text-muted)] text-sm font-medium tracking-wider uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:rounded-sm"
            >
              {link.label}
            </SmartLink>
          ))}

          <LanguageSwitcher />

          {/* CTA */}
          <SmartLink
            href="/#reservation"
            className="inline-flex items-center gap-2 bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-[var(--brand-primary-fg)] text-sm font-semibold tracking-wider uppercase px-5 py-2.5 rounded-[var(--brand-radius-btn)] transition-all duration-200 hover:shadow-[0_4px_24px_var(--brand-shadow-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--brand-secondary)]"
            aria-label={t("reserveBtn")}
          >
            {t("reserveBtn")}
          </SmartLink>
        </nav>

        {/* Mobile: phone + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <LanguageSwitcher />

          <a
            href={`tel:${restaurant.contact.phoneBtn}`}
            className="inline-flex items-center gap-1.5 bg-[var(--brand-primary)] text-[var(--brand-primary-fg)] text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-[var(--brand-radius-btn)]"
            aria-label={t("call")}
          >
            <Phone size={12} strokeWidth={2.5} aria-hidden="true" />
            {t("call")}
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
