/**
 * MonarFlow design tokens shared by every screen.
 * Colours meet WCAG AA contrast on their matching background.
 */
export const colors = {
  light: {
    background: '#FFFFFF',
    surface: '#F4F6F8',
    text: '#111827',
    textMuted: '#4B5563',
    primary: '#1D4ED8',
    danger: '#B91C1C',
    warning: '#B45309',
    success: '#047857',
  },
  dark: {
    background: '#0B0F14',
    surface: '#161B22',
    text: '#F3F4F6',
    textMuted: '#9CA3AF',
    primary: '#60A5FA',
    danger: '#F87171',
    warning: '#FBBF24',
    success: '#34D399',
  },
} as const;

export type ColorScheme = keyof typeof colors;
export type ThemeColors = (typeof colors)[ColorScheme];

/** Spacing scale in density-independent pixels. */
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;

/** Minimum touch target size (44 pt) for accessibility. */
export const minTouchTarget = 44;
