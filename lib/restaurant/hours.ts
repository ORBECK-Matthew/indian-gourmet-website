import restaurant from "@/config/restaurant.json";
import { DayHours } from "../types";
import { DayKey } from "../constants";

export const DAY_KEYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;

export function getTodayHours(closedLabel: string): string {
  const dayKey = DAY_KEYS[new Date().getDay()];
  const day = restaurant.hours[dayKey];

  if (!day) return closedLabel;

  return day.periods.map((p) => `${p.open} – ${p.close}`).join(" · ");
}

export function formatPeriods(
  periods: { open: string; close: string }[],
): string {
  return periods.map((p) => `${p.open}–${p.close}`).join(" · ");
}

// ─── compressHours reçoit les labels traduits en paramètre ────────────────────

export function compressHours(
  dayShort: Record<DayKey, string>,
  closedLabel: string,
) {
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
      value: getDayPeriods(current.hours, closedLabel),
    });
    i = j;
  }
  return groups;
}

export function getTodayKey(): DayKey {
  return DAY_KEYS[new Date().getDay()];
}

/** Convertit "HH:MM" en minutes depuis minuit */
function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** Vérifie si l'heure actuelle est dans l'une des plages du jour */
export function isCurrentlyOpen(): boolean {
  const todayKey = getTodayKey();
  const todayHours = restaurant.hours[todayKey];
  if (!todayHours) return false;

  const nowMinutes = new Date().getHours() * 60 + new Date().getMinutes();

  return todayHours.periods.some(
    ({ open, close }) =>
      nowMinutes >= toMinutes(open) && nowMinutes < toMinutes(close),
  );
}

export function getDayPeriods(
  day: DayHours | null | undefined,
  closedLabel: string,
): string {
  if (!day) return closedLabel;
  return formatPeriods(day.periods);
}
