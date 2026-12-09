// Prabodha design tokens — exact port of src/styles/tokens.css (light + dark).

export interface Palette {
  bg: string; bgSubtle: string; bgElevated: string; bgFloating: string; bgGlass: string;
  border: string; borderStrong: string;
  textPrimary: string; textSecondary: string; textMuted: string; textDisabled: string;
  brand: string; brandDeep: string; brandElectric: string; lavender: string; softLavender: string;
  lime: string; warmWhite: string; nearBlack: string; darkSurface: string;
  actionPrimaryBg: string; actionPrimaryHover: string; actionPrimaryText: string;
  actionSecondaryBg: string; actionSecondaryHover: string; actionSecondaryText: string;
  success: string; successBg: string; warning: string; warningBg: string;
  error: string; errorBg: string; info: string; infoBg: string;
  online: string; read: string;
}

export const light: Palette = {
  bg: '#FAF8FF', bgSubtle: '#F3EEFF', bgElevated: '#FFFFFF', bgFloating: '#FFFFFF',
  bgGlass: 'rgba(250,248,255,0.82)',
  border: 'rgba(91,25,201,0.10)', borderStrong: 'rgba(91,25,201,0.22)',
  textPrimary: '#090511', textSecondary: '#3D3550', textMuted: '#6E6584', textDisabled: '#A79FB9',
  brand: '#8B2CF5', brandDeep: '#5B19C9', brandElectric: '#A855F7', lavender: '#C98AFF',
  softLavender: '#E8D5FF', lime: '#D7FF00', warmWhite: '#FAF8FF', nearBlack: '#090511', darkSurface: '#140D20',
  actionPrimaryBg: '#8B2CF5', actionPrimaryHover: '#5B19C9', actionPrimaryText: '#FFFFFF',
  actionSecondaryBg: '#F3EEFF', actionSecondaryHover: '#E8D5FF', actionSecondaryText: '#5B19C9',
  success: '#16A34A', successBg: 'rgba(22,163,74,0.10)', warning: '#D97706', warningBg: 'rgba(217,119,6,0.10)',
  error: '#DC2626', errorBg: 'rgba(220,38,38,0.10)', info: '#2563EB', infoBg: 'rgba(37,99,235,0.10)',
  online: '#16A34A', read: '#2563EB',
};

export const dark: Palette = {
  bg: '#090511', bgSubtle: '#100A1B', bgElevated: '#140D20', bgFloating: '#1B122B',
  bgGlass: 'rgba(9,5,17,0.84)',
  border: 'rgba(201,138,255,0.12)', borderStrong: 'rgba(201,138,255,0.25)',
  textPrimary: '#FAF8FF', textSecondary: '#C8BEDE', textMuted: '#8E82AA', textDisabled: '#5B5075',
  brand: '#8B2CF5', brandDeep: '#5B19C9', brandElectric: '#A855F7', lavender: '#C98AFF',
  softLavender: '#E8D5FF', lime: '#D7FF00', warmWhite: '#FAF8FF', nearBlack: '#090511', darkSurface: '#140D20',
  actionPrimaryBg: '#8B2CF5', actionPrimaryHover: '#A855F7', actionPrimaryText: '#FFFFFF',
  actionSecondaryBg: 'rgba(139,44,245,0.16)', actionSecondaryHover: 'rgba(139,44,245,0.26)', actionSecondaryText: '#E8D5FF',
  success: '#4ADE80', successBg: 'rgba(74,222,128,0.14)', warning: '#FBBF24', warningBg: 'rgba(251,191,36,0.14)',
  error: '#F87171', errorBg: 'rgba(248,113,113,0.14)', info: '#60A5FA', infoBg: 'rgba(96,165,250,0.14)',
  online: '#4ADE80', read: '#60A5FA',
};

// Back-compat: default export used across existing screens (dark palette fields).
export const colors = {
  ...dark,
  brandDark: '#5B19C9', brandLight: '#C98AFF',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { control: 8, input: 10, card: 14, panel: 20, hero: 24, full: 999, sm: 8, md: 12, lg: 16, xl: 24 } as const;

export const fonts = {
  display: 'Manrope_700Bold',
  sans: 'Inter_400Regular',
  sansMedium: 'Inter_500Medium',
  sansSemi: 'Inter_600SemiBold',
  sansBold: 'Inter_700Bold',
  mono: 'JetBrainsMono_400Regular',
} as const;

export const streamLabels: Record<string, string> = {
  cs: 'Company Secretary (CS)',
  ca: 'Chartered Accountancy (CA)',
  engineering: 'Engineering',
  medical: 'Medical',
};
