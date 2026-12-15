// ============================================================================
//  theme.js — Paleta de colores y utilidades de estilo compartidas
// ============================================================================

export const colors = {
  bg: '#0B1120',
  bgSoft: '#111A2E',
  card: '#16213C',
  cardAlt: '#1C2A4A',
  border: 'rgba(255,255,255,0.08)',
  primary: '#3B82F6',
  primaryDark: '#1D4ED8',
  accent: '#F59E0B',
  accentSoft: '#FBBF24',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  textDim: '#64748B',
  success: '#22C55E',
  danger: '#EF4444',
};

export const gradients = {
  hero: ['#1D4ED8', '#3B82F6', '#60A5FA'],
  accent: ['#F59E0B', '#FBBF24'],
  card: ['#16213C', '#1C2A4A'],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  full: 999,
};

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: {
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 6,
  },
};
