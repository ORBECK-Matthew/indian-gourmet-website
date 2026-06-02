import type { MenuSection, Dish } from "@/lib/types";
import {
  BadgeIcons,
  VegetarianIcon,
  GlutenFreeIcon,
  SpicyIcon,
} from "@/components/menu/menuIcons";
import { Link } from "next-view-transitions";
import { getLocale, getTranslations } from "next-intl/server";
import { restaurant } from "@/lib/data";
import { menus } from "@/lib/menu";

// ─── Dish row ────────────────────────────────────────────────────────────────

function DishRow({ dish }: { dish: Dish }) {
  return (
    <div className="group flex items-start justify-between gap-4 py-5 border-b border-[var(--menu-border)] last:border-0">
      {/* Left */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-x-1 mb-1">
          <h3 className="font-[family-name:var(--brand-font-body)] text-[var(--menu-text)] text-base md:text-[17px] font-semibold leading-snug">
            {dish.name}
          </h3>
          {dish.nameBilingual && (
            <span className="text-[var(--menu-text-muted)] text-sm font-light">
              — {dish.nameBilingual}
            </span>
          )}
          <BadgeIcons badges={dish.badges} />
          {dish.note && (
            <span className="text-[10px] font-medium tracking-wider uppercase text-[var(--menu-accent)] italic ml-1">
              ({dish.note})
            </span>
          )}
        </div>
        <p className="text-[var(--menu-text-muted)] text-sm leading-relaxed font-light max-w-prose">
          {dish.description}
        </p>
      </div>

      {/* Price */}
      <div className="shrink-0 pt-0.5">
        <span className="font-[family-name:var(--brand-font-body)] text-[var(--menu-text)] text-base md:text-[17px] font-semibold tabular-nums whitespace-nowrap">
          {dish.price.toLocaleString("fr-FR")}{" "}
          <span className="text-xs font-normal text-[var(--menu-text-muted)]">
            XPF
          </span>
        </span>
      </div>
    </div>
  );
}

// ─── Section block ────────────────────────────────────────────────────────────

function MenuSection({ section }: { section: MenuSection }) {
  return (
    <section
      aria-labelledby={`section-${section.title}`}
      className="mb-14 md:mb-20"
    >
      {/* Section header */}
      <div className="mb-6 pb-4 border-b-2 border-[var(--menu-accent)]">
        <h2
          id={`section-${section.title}`}
          className="font-[family-name:var(--menu-font-heading)] text-[var(--menu-accent)] text-xl md:text-2xl font-bold tracking-tight uppercase"
        >
          {section.title}
        </h2>
        {section.subtitle && (
          <p className="text-[var(--menu-text-muted)] text-xs tracking-[0.2em] uppercase mt-1 font-medium">
            {section.subtitle}
          </p>
        )}
      </div>

      {/* Dishes */}
      <div role="list">
        {section.dishes.map((dish) => (
          <div key={dish.name} role="listitem">
            <DishRow dish={dish} />
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default async function MenuPage() {
  const t = await getTranslations("menuPage");
  const locale = await getLocale();

  const menu = menus[locale];
  return (
    <>
      <div
        className="min-h-screen pt-12 md:pt-16"
        style={{ backgroundColor: "var(--menu-bg)", color: "var(--menu-text)" }}
      >
        {/* ── Main content ── */}
        <main className="max-w-3xl mx-auto px-5 md:px-8 py-12 md:py-16">
          {/* Légende des icônes */}
          <div
            className="mb-12 p-5 rounded-lg flex flex-wrap gap-x-6 gap-y-2 text-xs"
            style={{
              backgroundColor: "var(--menu-surface)",
              border: "1px solid var(--menu-border)",
              color: "var(--menu-text-muted)",
            }}
            role="note"
            aria-label="Légende des pictogrammes"
          >
            <span
              className="font-semibold w-full mb-1 tracking-wider uppercase text-[10px]"
              style={{ color: "var(--menu-text-muted)" }}
            >
              {t("legend")}
            </span>
            <span className="flex items-center gap-1.5">
              <VegetarianIcon /> {t("vegetarian")}
            </span>
            <span className="flex items-center gap-1.5">
              <GlutenFreeIcon /> {t("glutenFree")}
            </span>
            <span className="flex items-center gap-1.5">
              <SpicyIcon level={1} /> {t("spicy")}
            </span>
            <span className="flex items-center gap-1.5">
              <SpicyIcon level={2} /> {t("mediumSpicy")}
            </span>
            <span className="flex items-center gap-1.5">
              <SpicyIcon level={3} /> {t("hotSpicy")}
            </span>
          </div>

          {/* Sections du menu */}
          {menu.map((section) => (
            <MenuSection key={section.title} section={section} />
          ))}

          {/* Note de bas de page */}
          <footer className="mt-8 pt-8 border-t border-[var(--menu-border)] text-center">
            <p
              className="text-xs tracking-wider uppercase"
              style={{ color: "var(--menu-text-muted)" }}
            >
              TGC incluse{" "}
              <Link
                href={restaurant.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold"
                style={{ color: "var(--menu-accent)" }}
              >
                instagram : @indiangourmetnoumea
              </Link>
              {" / "}
              <Link
                href={restaurant.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold"
                style={{ color: "var(--menu-accent)" }}
              >
                facebook : @indiangourmetnoumea
              </Link>
            </p>
          </footer>
        </main>
      </div>
    </>
  );
}
