/**
 * MovCin Design Tokens
 * Shared across web and mobile to enforce visual consistency.
 */
export const MOVCIN_THEME = {
  brand: {
    name: 'MovCin',
    tagline: 'Your Movies. Your World.',
  },
  colors: {
    bgCanvas: '#08080A',
    bgSurface: '#111115',
    bgElevated: '#18181D',
    bgOverlay: 'rgba(8, 8, 10, 0.82)',
    borderSubtle: 'rgba(255, 255, 255, 0.08)',
    borderStrong: 'rgba(255, 255, 255, 0.16)',
    accentPrimary: '#E50914',
    accentHover: '#C10712',
    textPrimary: '#F4F4F5',
    textSecondary: '#A1A1AA',
    textMuted: '#71717A',
    statusSuccess: '#22C55E',
    statusWarning: '#F59E0B',
    statusError: '#EF4444',
  },
  radius: {
    none: '0px',
    sm: '4px',
    md: '6px',
    lg: '8px',
  },
} as const;
