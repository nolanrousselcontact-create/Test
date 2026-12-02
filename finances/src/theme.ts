/**
 * THÈME — tout le style de l'appli est ici (couleurs, polices, arrondis, espacements).
 * Pour changer l'apparence, modifie uniquement ce fichier.
 */

export const colors = {
  // Fonds (du plus sombre au plus clair)
  background: '#0B0B0F',
  card: '#16161D',
  cardElevated: '#1E1E28',
  border: '#2A2A36',

  // Textes
  text: '#F5F5F7',
  textSecondary: '#A1A1AA',
  textMuted: '#6B6B76',

  // Une couleur par budget, reprise partout dans l'appli
  epargne: '#34D399', // vert
  obligatoire: '#60A5FA', // bleu
  plaisir: '#F472B6', // rose

  // États
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  accent: '#A78BFA',
} as const;

export const fonts = {
  // Tailles
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 28,
    xxl: 40,
    hero: 52,
  },
  weight: {
    regular: '400',
    medium: '500',
    bold: '700',
    black: '800',
  },
} as const;

export const radius = {
  sm: 8,
  md: 14,
  lg: 22,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;
