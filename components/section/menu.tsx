"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { restaurant } from "@/lib/data";
import type { MenuItem } from "@/lib/types";

// Tag badge
function DishTag({ tag }: { tag: string }) {
  const styles: Record<string, string> = {
    Signature:
      "bg-[var(--color-primary)]/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30",
    Chef: "bg-white/5 text-white/60 border border-white/15",
  };
  return (
    <span
      className={`inline-block text-[10px] font-semibold tracking-[0.2em] uppercase px-2.5 py-1 rounded-full ${
        styles[tag] ?? styles["Chef"]
      }`}
    >
      {tag}
    </span>
  );
}

// Single dish row
function DishRow({ item, index }: { item: MenuItem; index: number }) {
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
      className="group relative flex items-start justify-between gap-6 py-6 border-b border-white/8 cursor-default"
      role="listitem"
    >
      {/* Hover highlight */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 inset-y-0 -mx-4 bg-white/[0.025] rounded-sm"
      />

      {/* Left: name + description */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
          <h3 className="font-playfair text-white text-lg md:text-xl font-medium leading-snug group-hover:text-[var(--color-primary)] transition-colors duration-200">
            {item.name}
          </h3>
          {item.tag && <DishTag tag={item.tag} />}
        </div>
        <p className="text-white/45 text-sm leading-relaxed font-light">
          {item.description}
        </p>
      </div>

      {/* Right: price */}
      <div className="shrink-0 flex items-start pt-1">
        <motion.span
          animate={{
            color: hovered ? "var(--color-primary)" : "rgba(255,255,255,0.9)",
          }}
          transition={{ duration: 0.2 }}
          className="font-playfair text-xl font-semibold tabular-nums"
          aria-label={`${item.price} euros`}
        >
          {item.price}
          <span className="text-sm font-normal ml-0.5 opacity-60">€</span>
        </motion.span>
      </div>
    </motion.div>
  );
}

// Reusable reveal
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

export default function Menu() {
  const { menu } = restaurant;
  const [activeCategory, setActiveCategory] = useState<string>(
    menu[0]?.category ?? "",
  );

  const activeItems =
    menu.find((c) => c.category === activeCategory)?.items ?? [];

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="relative bg-neutral-950 overflow-hidden py-28 md:py-40"
    >
      {/* Background accent glow — right side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-60 -right-60 w-[700px] h-[700px] rounded-full opacity-[0.05]"
        style={{
          background: `radial-gradient(circle, var(--color-primary), transparent 70%)`,
        }}
      />

      <div className="max-w-5xl mx-auto px-5 md:px-8">
        {/* Section label */}
        <Reveal className="flex items-center gap-4 mb-12 md:mb-16">
          <div
            className="w-8 h-px bg-[var(--color-primary)]"
            aria-hidden="true"
          />
          <span className="text-[var(--color-primary)] text-xs font-semibold tracking-[0.3em] uppercase">
            Notre carte
          </span>
        </Reveal>

        {/* Heading */}
        <Reveal delay={0.06} className="mb-14 md:mb-18">
          <h2
            id="menu-heading"
            className="font-playfair text-white text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight max-w-lg"
          >
            Une cuisine de{" "}
            <em className="not-italic text-[var(--color-primary)]">saison</em>
            ,<br />
            sans compromis.
          </h2>
        </Reveal>

        {/* Category tabs */}
        <Reveal delay={0.1} className="mb-2">
          <div
            role="tablist"
            aria-label="Catégories du menu"
            className="flex items-center gap-0 border-b border-white/12"
          >
            {menu.map((cat) => (
              <button
                key={cat.category}
                role="tab"
                aria-selected={activeCategory === cat.category}
                aria-controls={`panel-${cat.category}`}
                id={`tab-${cat.category}`}
                onClick={() => setActiveCategory(cat.category)}
                className={`relative px-5 md:px-7 py-4 text-sm font-medium tracking-wider uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-inset ${
                  activeCategory === cat.category
                    ? "text-white"
                    : "text-white/35 hover:text-white/70"
                }`}
              >
                {cat.category}
                {/* Active underline */}
                {activeCategory === cat.category && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-primary)]"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Dish list — animated on category change */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            id={`panel-${activeCategory}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div role="list" aria-label={`Plats — ${activeCategory}`}>
              {activeItems.map((item, i) => (
                <DishRow key={item.name} item={item} index={i} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Footer note */}
        <Reveal
          delay={0.1}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8 border-t border-white/8"
        >
          <p className="text-white/30 text-xs tracking-wider leading-relaxed max-w-xs">
            Tous nos prix sont en euros et incluent les taxes. Le menu change
            selon les arrivages du marché.
          </p>
          <a
            href="#reservation"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#reservation")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-3 text-[var(--color-primary)] text-sm font-semibold tracking-[0.2em] uppercase group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-sm"
          >
            Réserver
            <span
              aria-hidden="true"
              className="block w-8 h-px bg-[var(--color-primary)] transition-all duration-300 group-hover:w-14"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
