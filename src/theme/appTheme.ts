// src/theme/appTheme.ts

export const AppTheme = {
  // ─────────────────────────────────────────────
  // Core Colors
  // ─────────────────────────────────────────────
  primary: '#007AFF',
  primaryContainer: '#E3F2FD',

  secondary: '#FF9800',
  secondaryContainer: '#FFE0B2',

  success: '#4CAF50',
  danger: '#D32F2F',
  warning: '#FFA000',
  info: '#0288D1',

  // ─────────────────────────────────────────────
  // Text Colors
  // ─────────────────────────────────────────────
  textPrimary: '#222222',
  textSecondary: '#666666',
  textMuted: '#999999',
  textOnPrimary: '#FFFFFF',

  // ─────────────────────────────────────────────
  // Background / Surface
  // ─────────────────────────────────────────────
  background: '#FFFFFF',
  surface: '#F7F7F7',
  card: '#FFFFFF',
  border: '#E0E0E0',

  // ─────────────────────────────────────────────
  // High Contrast Mode (optional)
  // ─────────────────────────────────────────────
  highContrast: {
    primary: '#000000',
    background: '#FFFFFF',
    textPrimary: '#000000',
    textSecondary: '#333333',
    border: '#000000',
  },

  // ─────────────────────────────────────────────
  // Spacing Tokens
  // ─────────────────────────────────────────────
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },

  // ─────────────────────────────────────────────
  // Radius Tokens
  // ─────────────────────────────────────────────
  radius: {
    sm: 6,
    md: 12,
    lg: 18,
    xl: 24,
  },

  // ─────────────────────────────────────────────
  // Shadows (iOS + Android friendly)
  // ─────────────────────────────────────────────
  shadow: {
    light: {
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 3 },
      elevation: 4,
    },
  },

  // ─────────────────────────────────────────────
  // Typography Scale
  // ─────────────────────────────────────────────
  typography: {
    h1: { fontSize: 32, fontWeight: '700' },
    h2: { fontSize: 26, fontWeight: '700' },
    h3: { fontSize: 22, fontWeight: '600' },
    body: { fontSize: 16, fontWeight: '400' },
    small: { fontSize: 14, fontWeight: '400' },
    tiny: { fontSize: 12, fontWeight: '400' },
  },
};
