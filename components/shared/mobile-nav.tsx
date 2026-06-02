"use client";

import { useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { createPortal } from "react-dom";
import { restaurant } from "@/lib/data";
import { usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { useTransitionRouter } from "next-view-transitions";

interface NavLink {
  label: string;
  href: string;
}

interface MobileNavProps {
  links: NavLink[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNav({ links, open, onOpenChange }: MobileNavProps) {
  const pathname = usePathname();
  const router = useTransitionRouter();
  const locale = useLocale();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleLinkClick = (href: string) => {
    onOpenChange(false);
    const isAnchorLink = href.startsWith("/#");
    const anchor = href.slice(1);

    if (!isAnchorLink) {
      router.push(href);
      return;
    }

    if (pathname === "/") {
      setTimeout(() => {
        document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth" });
      }, 300); // laisse le menu se fermer avant de scroller
    } else {
      router.push(`/${locale}${anchor}`);
    }
  };

  const overlay = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-40 bg-[var(--brand-secondary)]/95 backdrop-blur-xl flex flex-col justify-center items-center gap-2"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation mobile"
        >
          {/* Restaurant name */}
          <p className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-primary)] text-2xl mb-10 tracking-widest">
            {restaurant.meta.name}
          </p>

          {/* Nav links */}
          <nav className="flex flex-col items-center gap-6">
            {links.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => handleLinkClick(link.href)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.05 + i * 0.07,
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-4xl hover:text-[var(--brand-primary)] transition-colors duration-200 focus-visible:outline-none focus-visible:text-[var(--brand-primary)]"
              >
                {link.label}
              </motion.button>
            ))}
          </nav>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="w-12 h-px bg-[var(--brand-primary)]/50 my-8"
          />

          {/* Address */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="text-[var(--brand-text-muted)] text-sm tracking-widest uppercase"
          >
            {restaurant.contact.address.split(",")[1]?.trim() ?? ""}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* Hamburger / Close button */}
      <button
        onClick={() => onOpenChange(!open)}
        aria-expanded={open}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        className="relative z-50 p-2 text-[var(--brand-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-[var(--brand-radius-card)]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span
              key="menu"
              initial={{ opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
              transition={{ duration: 0.2 }}
            >
              <Menu size={22} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {typeof window !== "undefined" && createPortal(overlay, document.body)}
    </>
  );
}
