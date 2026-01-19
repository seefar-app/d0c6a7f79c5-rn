const goldenHour = {
  primary: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  accent: {
    50: '#fff7ed',
    100: '#ffedd5',
    200: '#fed7aa',
    300: '#fdba74',
    400: '#fb923c',
    500: '#f97316',
    600: '#ea580c',
    700: '#c2410c',
    800: '#9a3412',
    900: '#7c2d12',
  },
  stone: {
    50: '#fafaf9',
    100: '#f5f5f4',
    200: '#e7e5e4',
    300: '#d6d3d1',
    400: '#a8a29e',
    500: '#78716c',
    600: '#57534e',
    700: '#44403c',
    800: '#292524',
    900: '#1c1917',
  },
};

const semanticColors = {
  success: {
    light: '#10b981',
    dark: '#34d399',
  },
  warning: {
    light: '#f59e0b',
    dark: '#fbbf24',
  },
  error: {
    light: '#ef4444',
    dark: '#f87171',
  },
  info: {
    light: '#3b82f6',
    dark: '#60a5fa',
  },
};

export const Colors = {
  light: {
    text: goldenHour.stone[900],
    textSecondary: goldenHour.stone[500],
    textTertiary: goldenHour.stone[400],
    background: goldenHour.stone[50],
    backgroundSecondary: '#ffffff',
    backgroundTertiary: goldenHour.stone[100],
    tint: goldenHour.primary[600],
    tintLight: goldenHour.primary[100],
    accent: goldenHour.accent[500],
    accentLight: goldenHour.accent[100],
    border: goldenHour.stone[200],
    borderLight: goldenHour.stone[100],
    card: '#ffffff',
    cardElevated: '#ffffff',
    icon: goldenHour.stone[500],
    tabIconDefault: goldenHour.stone[400],
    tabIconSelected: goldenHour.primary[600],
    ...semanticColors,
    gradient: {
      primary: ['#d97706', '#f59e0b', '#fbbf24'] as const,
      warm: ['#f59e0b', '#fbbf24', '#fde68a'] as const,
      sunset: ['#ea580c', '#f97316', '#fb923c'] as const,
      golden: ['#b45309', '#d97706', '#f59e0b'] as const,
    },
    shadow: {
      color: '#000000',
      opacity: 0.1,
    },
  },
  dark: {
    text: goldenHour.stone[50],
    textSecondary: goldenHour.stone[400],
    textTertiary: goldenHour.stone[500],
    background: goldenHour.stone[900],
    backgroundSecondary: goldenHour.stone[800],
    backgroundTertiary: goldenHour.stone[700],
    tint: goldenHour.primary[400],
    tintLight: goldenHour.primary[900],
    accent: goldenHour.accent[400],
    accentLight: goldenHour.accent[900],
    border: goldenHour.stone[700],
    borderLight: goldenHour.stone[800],
    card: goldenHour.stone[800],
    cardElevated: goldenHour.stone[700],
    icon: goldenHour.stone[400],
    tabIconDefault: goldenHour.stone[500],
    tabIconSelected: goldenHour.primary[400],
    ...semanticColors,
    gradient: {
      primary: ['#92400e', '#b45309', '#d97706'] as const,
      warm: ['#b45309', '#d97706', '#f59e0b'] as const,
      sunset: ['#9a3412', '#c2410c', '#ea580c'] as const,
      golden: ['#78350f', '#92400e', '#b45309'] as const,
    },
    shadow: {
      color: '#000000',
      opacity: 0.3,
    },
  },
};

export const Gradients = {
  goldenHour: ['#d97706', '#f59e0b', '#fbbf24'] as const,
  warmSunset: ['#ea580c', '#f97316', '#fbbf24'] as const,
  premiumGold: ['#b45309', '#d97706', '#f59e0b'] as const,
  softGlow: ['#fef3c7', '#fde68a', '#fcd34d'] as const,
  overlay: ['transparent', 'rgba(0,0,0,0.7)'] as const,
  overlayLight: ['transparent', 'rgba(0,0,0,0.5)'] as const,
  overlayGolden: ['rgba(217,119,6,0.3)', 'rgba(0,0,0,0.8)'] as const,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  golden: {
    shadowColor: '#d97706',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
};

export type ColorScheme = 'light' | 'dark';
export type ThemeColors = typeof Colors.light;