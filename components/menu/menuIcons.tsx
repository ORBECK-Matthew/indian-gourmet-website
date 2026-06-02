import { Badge } from "@/lib/types";

export function SpicyIcon({ level = 1 }: { level?: number }) {
  const label =
    level === 1 ? "Épicé" : level === 2 ? "Moyennement épicé" : "Très épicé";

  return (
    <span title={label} aria-label={label} className="inline-flex items-center">
      {Array.from({ length: level }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="w-4 h-4 text-[#c0392b]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M15.5 2C13 2 11 4 11 6.5c0 1.06.38 2.03 1 2.78L8.35 13.5C7.5 12.57 6.32 12 5 12c-2.76 0-5 2.24-5 5 0 2.76 2.24 5 5 5 1.78 0 3.34-.93 4.24-2.34l2.41-3.88C12.47 16.54 13.69 17 15 17c2.76 0 5-2.24 5-5 0-1.06-.38-2.03-1-2.78l1.42-1.42C21.13 9.13 22 10 22 11h-2c0 1.1.9 2 2 2v2c-1.34 0-2.52-.54-3.38-1.41l-1.41 1.41C18.06 15.47 18 15.74 18 16c0 1.1-.9 2-2 2s-2-.9-2-2c0-.26-.06-.53-.17-.77l-2.49-4.98C11.74 9.98 11.5 9.5 11.5 9c0-1.1.9-2 2-2 .26 0 .53.06.77.17l.99.5C15.5 6.57 15.5 5.5 15.5 4.5c0-.55.45-1 1-1s1 .45 1 1c0 .28-.11.53-.29.71l1.41 1.41C19.5 5.66 20 4.5 20 3.5 20 2.67 19.33 2 18.5 2H15.5z" />
        </svg>
      ))}
    </span>
  );
}

export function GlutenFreeIcon() {
  return (
    <span
      title="Sans gluten"
      aria-label="Sans gluten"
      className="inline-flex items-center"
    >
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 text-[#27ae60]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" strokeLinecap="round" />
        <text
          x="6"
          y="16"
          fontSize="8"
          fontWeight="bold"
          fill="currentColor"
          stroke="none"
        >
          GF
        </text>
      </svg>
    </span>
  );
}

export function VegetarianIcon() {
  return (
    <span
      title="Végétarien"
      aria-label="Végétarien"
      className="inline-flex items-center"
    >
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 text-[#2ecc71]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2-8 2S19 4 17 8z" />
      </svg>
    </span>
  );
}

export function BadgeIcons({ badges }: { badges?: Badge[] }) {
  if (!badges?.length) return null;

  return (
    <span
      className="inline-flex items-center gap-1 ml-1.5"
      role="list"
      aria-label="Caractéristiques du plat"
    >
      {badges.map((b) => {
        if (b === "spicy")
          return (
            <span key={b} role="listitem">
              <SpicyIcon level={1} />
            </span>
          );

        if (b === "medium-spicy")
          return (
            <span key={b} role="listitem">
              <SpicyIcon level={2} />
            </span>
          );

        if (b === "very-spicy")
          return (
            <span key={b} role="listitem">
              <SpicyIcon level={3} />
            </span>
          );

        if (b === "gluten-free")
          return (
            <span key={b} role="listitem">
              <GlutenFreeIcon />
            </span>
          );

        if (b === "vegetarian")
          return (
            <span key={b} role="listitem">
              <VegetarianIcon />
            </span>
          );

        return null;
      })}
    </span>
  );
}
