import { Platform } from 'react-native';

// Original Colors kept for backward compat with existing themed components
const tintColorLight = '#4d41df';
const tintColorDark = '#c4c0ff';

export const Colors = {
  light: {
    text: '#1b1b24',
    background: '#fcf8ff',
    tint: tintColorLight,
    icon: '#464555',
    tabIconDefault: '#464555',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#e4e1ee',
    background: '#1b1b24',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

// Design system color tokens (from math_blitz/DESIGN.md)
export const C = {
  primary: '#4d41df',
  onPrimary: '#ffffff',
  primaryContainer: '#675df9',
  onPrimaryContainer: '#fffbff',
  primaryFixed: '#e3dfff',
  primaryFixedDim: '#c4c0ff',
  onPrimaryFixed: '#100069',
  onPrimaryFixedVariant: '#3622ca',
  inversePrimary: '#c4c0ff',

  secondary: '#006e2f',
  onSecondary: '#ffffff',
  secondaryContainer: '#6bff8f',
  onSecondaryContainer: '#007432',
  secondaryFixed: '#6bff8f',
  secondaryFixedDim: '#4ae176',
  onSecondaryFixed: '#002109',
  onSecondaryFixedVariant: '#005321',

  tertiary: '#994100',
  onTertiary: '#ffffff',
  tertiaryContainer: '#c05400',
  onTertiaryContainer: '#fffbff',
  tertiaryFixed: '#ffdbca',
  tertiaryFixedDim: '#ffb690',

  error: '#ba1a1a',
  onError: '#ffffff',
  errorContainer: '#ffdad6',
  onErrorContainer: '#93000a',

  surface: '#fcf8ff',
  surfaceDim: '#dcd8e5',
  surfaceBright: '#fcf8ff',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f6f2ff',
  surfaceContainer: '#f0ecf9',
  surfaceContainerHigh: '#eae6f3',
  surfaceContainerHighest: '#e4e1ee',
  onSurface: '#1b1b24',
  onSurfaceVariant: '#464555',
  inverseSurface: '#302f39',
  inverseOnSurface: '#f3effc',
  outline: '#777587',
  outlineVariant: '#c7c4d8',
  surfaceTint: '#4f44e2',
  background: '#fcf8ff',
  onBackground: '#1b1b24',
  surfaceVariant: '#e4e1ee',
} as const;

// Design system spacing (px values)
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  containerMargin: 24,
  gutter: 16,
} as const;

// Design system border radii
export const Radius = {
  sm: 4,
  DEFAULT: 8,
  md: 12,
  lg: 16,
  xl: 24,
  tray: 32,
  full: 9999,
} as const;

// Typography scale
export const Typography = {
  displayMath: { fontFamily: 'Lexend_700Bold', fontSize: 48, lineHeight: 56, letterSpacing: -0.02 * 48 },
  displayMathMobile: { fontFamily: 'Lexend_700Bold', fontSize: 36, lineHeight: 44, letterSpacing: -0.02 * 36 },
  headlineLg: { fontFamily: 'Lexend_600SemiBold', fontSize: 32, lineHeight: 40 },
  headlineMd: { fontFamily: 'Lexend_600SemiBold', fontSize: 24, lineHeight: 32 },
  bodyLg: { fontFamily: 'Inter_400Regular', fontSize: 18, lineHeight: 28 },
  bodyMd: { fontFamily: 'Inter_400Regular', fontSize: 16, lineHeight: 24 },
  labelBold: { fontFamily: 'Inter_600SemiBold', fontSize: 14, lineHeight: 20, letterSpacing: 0.05 * 14 },
  labelSm: { fontFamily: 'Inter_500Medium', fontSize: 12, lineHeight: 16 },
} as const;

export const MAX_CONTENT_WIDTH = 560;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
