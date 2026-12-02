/**
 * FONCTION CENTRALE DES CYCLES BUDGÉTAIRES.
 * Un cycle va du 20 (jour de paie) au 19 du mois suivant, inclus.
 * Tout le reste de l'appli (budgets, alertes, bilans) DOIT passer par ici.
 */

export const PAYDAY = 20;

export type Cycle = {
  /** Identifiant stable, ex. "2026-11" = cycle qui commence le 20 novembre 2026 */
  id: string;
  /** Premier jour du cycle, 00:00:00.000 (heure locale) */
  start: Date;
  /** Dernier jour du cycle (le 19), 23:59:59.999 (heure locale) */
  end: Date;
};

const pad = (n: number) => String(n).padStart(2, '0');

function cycleStartingIn(year: number, monthIndex: number): Cycle {
  const start = new Date(year, monthIndex, PAYDAY, 0, 0, 0, 0);
  const end = new Date(year, monthIndex + 1, PAYDAY - 1, 23, 59, 59, 999);
  return { id: `${start.getFullYear()}-${pad(start.getMonth() + 1)}`, start, end };
}

/** Le cycle qui contient la date donnée (par défaut : maintenant). */
export function getCycle(date: Date = new Date()): Cycle {
  const offset = date.getDate() >= PAYDAY ? 0 : -1;
  return cycleStartingIn(date.getFullYear(), date.getMonth() + offset);
}

/** Retrouve un cycle depuis son identifiant "AAAA-MM". */
export function getCycleById(id: string): Cycle {
  const [y, m] = id.split('-').map(Number);
  return cycleStartingIn(y, m - 1);
}

/** Cycle décalé : -1 = précédent, +1 = suivant. */
export function shiftCycle(cycle: Cycle, delta: number): Cycle {
  return cycleStartingIn(cycle.start.getFullYear(), cycle.start.getMonth() + delta);
}

export function isInCycle(date: Date, cycle: Cycle): boolean {
  return date >= cycle.start && date <= cycle.end;
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Nombre de jours restants dans le cycle, aujourd'hui compris (le 19 → 1). */
export function daysLeftInCycle(date: Date = new Date()): number {
  const cycle = getCycle(date);
  const ms = startOfDay(cycle.end).getTime() - startOfDay(date).getTime();
  return Math.round(ms / 86_400_000) + 1;
}

/** Nombre total de jours du cycle (28 à 31). */
export function cycleLength(cycle: Cycle): number {
  const ms = startOfDay(cycle.end).getTime() - startOfDay(cycle.start).getTime();
  return Math.round(ms / 86_400_000) + 1;
}
