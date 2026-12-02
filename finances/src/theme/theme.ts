/**
 * THÈME UNIQUE DE L'APPLI : couleurs, polices, arrondis, espacements.
 * Pour changer le look de toute l'appli, c'est ici et nulle part ailleurs.
 */

export const colors = {
  background: '#0B0D12',
  surface: '#151922',
  surfaceAlt: '#1E2330',
  border: '#2A3040',
  text: '#F4F6FB',
  textMuted: '#8B93A7',

  // Une couleur par budget, reprise partout
  epargne: '#3DDC97',
  obligatoire: '#4C8DFF',
  plaisir: '#FF7AB6',

  success: '#3DDC97',
  warning: '#FFB547',
  danger: '#FF5C5C',
} as const;

export const budgetColors = {
  epargne: colors.epargne,
  obligatoire: colors.obligatoire,
  plaisir: colors.plaisir,
} as const;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;

export const radius = { sm: 10, md: 16, lg: 24, pill: 999 } as const;

export const fonts = {
  sizes: { caption: 12, body: 15, title: 20, headline: 28, hero: 40 },
  weights: { regular: '400', medium: '600', bold: '800' },
} as const;
