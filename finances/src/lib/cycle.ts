/**
 * CYCLE BUDGÉTAIRE — la seule fonction qui décide des dates d'un cycle.
 * Un cycle va du 20 (jour de paie) au 19 du mois suivant, inclus.
 * Tout le reste de l'appli (budgets, alertes, bilans) doit passer par ici.
 */

export const CYCLE_START_DAY = 20;

export type Cycle = {
  /** Premier jour du cycle (le 20), à 00:00 heure locale */
  start: Date;
  /** Dernier jour du cycle (le 19), à 00:00 heure locale */
  end: Date;
  /** Premier jour du cycle suivant (sert de borne exclusive pour les requêtes) */
  nextStart: Date;
  /** Identifiant lisible et triable, ex. "2026-11" pour le cycle 20 nov → 19 déc */
  id: string;
};

/** Date locale au format AAAA-MM-JJ (format de stockage des dates en base). */
export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Lit une date AAAA-MM-JJ en date locale (sans décalage de fuseau). */
export function fromISODate(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Renvoie le cycle qui contient `date`.
 * `offset` = 0 pour ce cycle, -1 pour le précédent, +1 pour le suivant.
 */
export function getCycle(date: Date = new Date(), offset = 0): Cycle {
  let year = date.getFullYear();
  let month = date.getMonth(); // 0 = janvier
  if (date.getDate() < CYCLE_START_DAY) month -= 1;
  month += offset;

  // new Date() gère tout seul les mois hors 0..11 (ex. -1 = décembre de l'année d'avant)
  const start = new Date(year, month, CYCLE_START_DAY);
  const nextStart = new Date(year, month + 1, CYCLE_START_DAY);
  const end = new Date(year, month + 1, CYCLE_START_DAY - 1);

  year = start.getFullYear();
  const id = `${year}-${String(start.getMonth() + 1).padStart(2, '0')}`;
  return { start, end, nextStart, id };
}

/** Nombre de jours restants dans le cycle, aujourd'hui compris (le 19 → 1). */
export function daysLeftInCycle(date: Date = new Date()): number {
  const { nextStart } = getCycle(date);
  const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((nextStart.getTime() - today.getTime()) / 86_400_000);
}

/** Nombre total de jours du cycle (28 à 31 selon les mois). */
export function cycleLength(cycle: Cycle): number {
  return Math.round((cycle.nextStart.getTime() - cycle.start.getTime()) / 86_400_000);
}

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

/** Libellé court, ex. "20 nov. → 19 déc." */
export function cycleLabel(cycle: Cycle): string {
  const f = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()]}`;
  return `${f(cycle.start)} → ${f(cycle.end)}`;
}
