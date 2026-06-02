"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggle = () => {
    router.replace(pathname, { locale: locale === "fr" ? "en" : "fr" });
  };

  return (
    <button
      onClick={toggle}
      className="relative flex items-center gap-1 text-xs font-semibold tracking-wider uppercase text-[var(--brand-text-muted)] transition-colors"
      aria-label={locale === "fr" ? "Switch to English" : "Passer en français"}
    >
      <span
        className={
          locale === "fr"
            ? "text-[var(--brand-text)]"
            : "hover:text-[var(--brand-text)] cursor-pointer"
        }
      >
        FR
      </span>
      <span className="opacity-40">/</span>
      <span
        className={
          locale === "en"
            ? "text-[var(--brand-text)]"
            : "hover:text-[var(--brand-text)] cursor-pointer"
        }
      >
        EN
      </span>
    </button>
  );
}
