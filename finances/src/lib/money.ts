/**
 * ARGENT — tous les montants sont stockés en centimes (nombres entiers).
 * 12,50 € est stocké 1250. On ne convertit en euros que pour l'affichage.
 */

/** 1250 → "12,50 €" */
export function formatEuros(cents: number, opts: { decimals?: boolean } = {}): string {
  const { decimals = true } = opts;
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: decimals ? 2 : 0,
    maximumFractionDigits: decimals ? 2 : 0,
  }).format(cents / 100);
}

/** "12,5" ou "12.50" → 1250. Renvoie null si la saisie n'est pas un montant valide. */
export function parseEuros(input: string): number | null {
  const clean = input.replace(/\s|€/g, '').replace(',', '.');
  if (!/^\d+(\.\d{0,2})?$/.test(clean)) return null;
  return Math.round(parseFloat(clean) * 100);
}
