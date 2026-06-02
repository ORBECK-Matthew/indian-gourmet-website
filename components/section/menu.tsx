"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "motion/react";
import { restaurant } from "@/lib/data";
import { useTranslations } from "next-intl";
import { Link } from "next-view-transitions";

// ─── Types ───────────────────────────────────────────────────────────────────

type TranslatedItem = {
  name: string;
  description: string | null;
  price: number;
  tag: string | null;
};

type TranslatedCategory = {
  key: "starters" | "mains" | "desserts";
  label: string;
  image: string;
  items: TranslatedItem[];
};

// ─── Constantes ──────────────────────────────────────────────────────────────

// Les clés de catégorie sont stables, les images aussi
const CATEGORY_IMAGES: Record<string, string> = {
  starters: "/images/entree.jpg",
  mains: "/images/dish.jpg",
  desserts: "/images/dessert.jpg",
};

// Les prix restent dans restaurant.json — on les récupère par position
function getPrices(restaurant: typeof import("@/lib/data").restaurant) {
  return {
    starters: restaurant.menu[0].items.map((i) => ({
      price: i.price,
      tag: i.tag,
    })),
    mains: restaurant.menu[1].items.map((i) => ({
      price: i.price,
      tag: i.tag,
    })),
    desserts: restaurant.menu[2].items.map((i) => ({
      price: i.price,
      tag: i.tag,
    })),
  };
}

// ─── Tag badge ───────────────────────────────────────────────────────────────

function DishTag({ tag }: { tag: string }) {
  const styles: Record<string, string> = {
    Signature:
      "bg-[var(--brand-primary)]/15 text-[var(--brand-primary)] border border-[var(--brand-primary)]/30",
    Chef: "bg-[var(--brand-text)]/5 text-[var(--brand-text-muted)] border border-[var(--brand-text)]/15",
  };
  return (
    <span
      className={`inline-block text-[10px] font-semibold tracking-[0.2em] uppercase px-2.5 py-1 rounded-[var(--brand-radius-btn)] ${
        styles[tag] ?? styles["Chef"]
      }`}
    >
      {tag}
    </span>
  );
}

// ─── Single dish row ─────────────────────────────────────────────────────────

function DishRow({ item, index }: { item: TranslatedItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex items-start justify-between gap-6 py-6 border-b border-[var(--brand-border)] cursor-default"
      role="listitem"
    >
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 inset-y-0 -mx-4 bg-[var(--brand-text)]/[0.025] rounded-[var(--brand-radius-card)]"
      />
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
          <h3 className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-lg md:text-xl font-medium leading-snug group-hover:text-[var(--brand-primary)] transition-colors duration-200">
            {item.name}
          </h3>
          {item.tag && <DishTag tag={item.tag} />}
        </div>
        {item.description && (
          <p className="text-[var(--brand-text-muted)] text-sm leading-relaxed font-light">
            {item.description}
          </p>
        )}
      </div>
      <div className="shrink-0 flex items-start pt-1">
        <motion.span
          animate={{
            color: hovered
              ? "var(--brand-primary)"
              : "color-mix(in oklch, var(--brand-text) 90%, transparent)",
          }}
          transition={{ duration: 0.2 }}
          className="font-[family-name:var(--brand-font-heading)] text-xl font-semibold tabular-nums"
          aria-label={`${item.price} francs CFP`}
        >
          {item.price}
          <span className="text-sm font-normal ml-0.5 opacity-60">XPF</span>
        </motion.span>
      </div>
    </motion.div>
  );
}

// ─── Reveal ──────────────────────────────────────────────────────────────────

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function Menu() {
  const t = useTranslations("menu");
  const prices = getPrices(restaurant);

  // Construction des catégories traduites à partir des messages
  // Les prix viennent de restaurant.json, les textes de messages/
  const categories: TranslatedCategory[] = (
    ["starters", "mains", "desserts"] as const
  ).map((key) => ({
    key,
    label: t(`${key}.label`),
    image: CATEGORY_IMAGES[key],
    items: (
      t.raw(`${key}.items`) as { name: string; description: string | null }[]
    ).map((item, i) => ({
      name: item.name,
      description: item.description,
      price: prices[key][i].price, // ← prix depuis restaurant.json
      tag: prices[key][i].tag, // ← tag depuis restaurant.json
    })),
  }));

  const [activeKey, setActiveKey] = useState<string>(categories[0].key);
  const activeCategory = categories.find((c) => c.key === activeKey)!;

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="relative bg-[var(--brand-surface-alt)] overflow-hidden py-28 md:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-60 -right-60 w-[700px] h-[700px] rounded-full opacity-[0.05]"
        style={{
          background: `radial-gradient(circle, var(--brand-primary), transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex gap-12 xl:gap-20 items-start">
          {/* Colonne image sticky */}
          <div className="hidden lg:block w-[38%] shrink-0 sticky top-24 self-start">
            <Reveal>
              <div className="relative aspect-[3/4] rounded-[var(--brand-radius-card)] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.35)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.image}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeCategory.image}
                      alt={activeCategory.label}
                      fill
                      sizes="38vw"
                      className="object-cover object-center"
                      quality={88}
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[var(--brand-surface)]/60 via-transparent to-transparent pointer-events-none"
                />
              </div>
            </Reveal>
          </div>

          {/* Colonne contenu */}
          <div className="flex-1 min-w-0">
            {/* Label */}
            <Reveal className="flex items-center gap-4 mb-12 md:mb-16">
              <div
                className="w-8 h-px bg-[var(--brand-primary)]"
                aria-hidden="true"
              />
              <span className="text-[var(--brand-primary)] text-xs font-semibold tracking-[0.3em] uppercase">
                {t("label")}
              </span>
            </Reveal>

            {/* Heading */}
            <Reveal delay={0.06} className="mb-14 md:mb-18">
              <h2
                id="menu-heading"
                className="font-[family-name:var(--brand-font-heading)] text-[var(--brand-text)] text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight max-w-lg"
              >
                {t("heading1")}{" "}
                <em className="not-italic text-[var(--brand-primary)]">
                  {t("headingAccent")}
                </em>
                ,<br />
                {t("heading2")}
              </h2>
            </Reveal>

            {/* Tabs */}
            <Reveal delay={0.1} className="mb-2">
              <div
                role="tablist"
                aria-label={t("tabsLabel")}
                className="flex items-center gap-0 border-b border-[var(--brand-border)]"
              >
                {categories.map((cat) => (
                  <button
                    key={cat.key}
                    role="tab"
                    aria-selected={activeKey === cat.key}
                    aria-controls={`panel-${cat.key}`}
                    id={`tab-${cat.key}`}
                    onClick={() => setActiveKey(cat.key)}
                    className={`relative px-5 md:px-7 py-4 text-sm font-medium tracking-wider uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-inset ${
                      activeKey === cat.key
                        ? "text-[var(--brand-text)]"
                        : "text-[var(--brand-text-muted)] hover:text-[var(--brand-text)]/70"
                    }`}
                  >
                    {cat.label}
                    {activeKey === cat.key && (
                      <motion.div
                        layoutId="tab-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--brand-primary)]"
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ))}
              </div>
            </Reveal>

            {/* Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeKey}
                id={`panel-${activeKey}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeKey}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div role="list" aria-label={activeCategory.label}>
                  {activeCategory.items.map((item, i) => (
                    <DishRow key={item.name} item={item} index={i} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Footer */}
            <Reveal
              delay={0.1}
              className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8 border-t border-[var(--brand-border)]"
            >
              <p className="text-[var(--brand-text-muted)] text-xs tracking-wider leading-relaxed max-w-xs" />
              <Link
                href="/menu"
                className="inline-flex items-center gap-3 text-[var(--brand-primary)] text-sm font-semibold tracking-[0.2em] uppercase group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] rounded-[var(--brand-radius-card)]"
              >
                {t("cta")}
                <span
                  aria-hidden="true"
                  className="block w-8 h-px bg-[var(--brand-primary)] transition-all duration-300 group-hover:w-14"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
