// ─── Paxpia Design System ─────────────────────────────────────────────────────

export const palette = {
  // ── Brand ──────────────────────────────────────────────────────────────────
  primary:     '#249dd9',   // vivid cyan
  primaryLight:'#61b6dee8',
  secondary:   '#482bd9',   // bright pink

  // ── Utility ────────────────────────────────────────────────────────────────
  white:       '#FFFFFF',
  black:       '#000000',
  success:     '#00E096',
  warning:     '#FFD60A',
  error:       '#FF4D6D',
  transparent: 'transparent',
} as const;

export const dark = {
  background:    '#0D0D14',   // near-black with a hint of purple
  surface:       '#17172A',
  card:          '#1E1E33',
  border:        '#2D2D4A',
  text:          '#F0F0FF',
  textSecondary: '#B0B0D0',
  textMuted:     '#6B6B99',
  icon:          '#C0C0E0',
  overlay:       'rgba(0,0,0,0.72)',
  inputBg:       '#1A1A2E',
  navBg:         'rgba(13,13,20,0.92)',
} as const;

export const light = {
  background:    '#F5F5FF',   // barely-there lavender white
  surface:       '#FFFFFF',
  card:          '#FFFFFF',
  border:        '#E0E0F0',
  text:          '#0D0D1A',
  textSecondary: '#4A4A6A',
  textMuted:     '#9090B0',
  icon:          '#3A3A5C',
  overlay:       'rgba(0,0,0,0.48)',
  inputBg:       '#F0F0FF',
  navBg:         'rgba(245,245,255,0.92)',
} as const;

export type ThemeColors = typeof dark;

export function getColors(isDark: boolean): ThemeColors {
  return (isDark ? dark : light) as unknown as ThemeColors;
}

export const spacing = {
  xs:   4,
  sm:   8,
  md:   16,
  lg:   24,
  xl:   32,
  xxl:  48,
} as const;

export const radius = {
  xs:   2,
  sm:   6,
  md:   10,
  lg:   14,
  xl:   18,
  full: 99,
} as const;

export const fontSize = {
  xs:   11,
  sm:   13,
  base: 15,
  md:   17,
  lg:   20,
  xl:   24,
  xxl:  30,
  xxxl: 38,
} as const;

export const fontWeight = {
  regular:   '300' as const,
  medium:    '400' as const,
  semibold:  '500' as const,
  bold:      '500' as const,
  extrabold: '600' as const,
  black:     '700' as const,
};

// ─── Typography ───────────────────────────────────────────────────────────────
// Poppins — all weights mapped to their file names as registered by RN font linker
export const fonts = {
  regular:   'Poppins-Regular',
  medium:    'Poppins-Medium',
  semibold:  'Poppins-SemiBold',
  bold:      'Poppins-Bold',
  extrabold: 'Poppins-ExtraBold',
  black:     'Poppins-Black',
  italic:    'Poppins-Italic',
  boldItalic:'Poppins-BoldItalic',
} as const;
// Plus Jakarta Sans — all weights mapped to their file names as registered by RN font linker
export const altFonts = {
  regular:   'PlusJakartaSans-Regular',
  medium:    'PlusJakartaSans-Medium',
  semibold:  'PlusJakartaSans-SemiBold',
  bold:      'PlusJakartaSans-Bold',
  extrabold: 'PlusJakartaSans-ExtraBold',
  black:     'PlusJakartaSans-Black',
  italic:    'PlusJakartaSans-Italic',
  boldItalic:'PlusJakartaSans-BoldItalic',
} as const;

// ─── Active app typography ──────────────────────────────────────────────────
// Single global switch for the app's font family. Everything that reads
// `useTheme().fonts` resolves to this, so flip it between `altFonts`
// (Plus Jakarta Sans) and `fonts` (Poppins) to re-skin typography app-wide.
export const appFonts = altFonts;