export type PanelTab = 'aim' | 'visuals' | 'brutal';

export type ThemePresetId = 'violet-cyan' | 'cobalt-ice' | 'crimson-amber' | 'emerald-teal';

export interface ThemePreset {
  id: ThemePresetId;
  name: string;
  primary: string;
  secondary: string;
  accentGlow: string;
  surfaceBg: string;
  cardBg: string;
  borderSubtle: string;
  buttonGradient: string;
  winFormsPrimaryRgb: string;
  winFormsSecondaryRgb: string;
}

export const THEME_PRESETS: Record<ThemePresetId, ThemePreset> = {
  'violet-cyan': {
    id: 'violet-cyan',
    name: 'Violet × Cyan (Base Match)',
    primary: '#A855F7',
    secondary: '#0EA5E9',
    accentGlow: 'rgba(168, 85, 247, 0.45)',
    surfaceBg: '#090C18',
    cardBg: '#0E1324',
    borderSubtle: 'rgba(139, 92, 246, 0.28)',
    buttonGradient: 'linear-gradient(135deg, #6366F1 0%, #A855F7 55%, #EC4899 100%)',
    winFormsPrimaryRgb: '168, 85, 247',
    winFormsSecondaryRgb: '14, 165, 233',
  },
  'cobalt-ice': {
    id: 'cobalt-ice',
    name: 'Cobalt × Ice',
    primary: '#3B82F6',
    secondary: '#22D3EE',
    accentGlow: 'rgba(59, 130, 246, 0.45)',
    surfaceBg: '#070B14',
    cardBg: '#0C1220',
    borderSubtle: 'rgba(59, 130, 246, 0.28)',
    buttonGradient: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 55%, #06B6D4 100%)',
    winFormsPrimaryRgb: '59, 130, 246',
    winFormsSecondaryRgb: '34, 211, 238',
  },
  'crimson-amber': {
    id: 'crimson-amber',
    name: 'Crimson × Amber',
    primary: '#F43F5E',
    secondary: '#F59E0B',
    accentGlow: 'rgba(244, 63, 94, 0.45)',
    surfaceBg: '#10090E',
    cardBg: '#180E15',
    borderSubtle: 'rgba(244, 63, 94, 0.28)',
    buttonGradient: 'linear-gradient(135deg, #E11D48 0%, #F43F5E 55%, #F59E0B 100%)',
    winFormsPrimaryRgb: '244, 63, 94',
    winFormsSecondaryRgb: '245, 158, 11',
  },
  'emerald-teal': {
    id: 'emerald-teal',
    name: 'Emerald × Teal',
    primary: '#10B981',
    secondary: '#06B6D4',
    accentGlow: 'rgba(16, 185, 129, 0.45)',
    surfaceBg: '#061012',
    cardBg: '#0B191B',
    borderSubtle: 'rgba(16, 185, 129, 0.28)',
    buttonGradient: 'linear-gradient(135deg, #059669 0%, #10B981 55%, #06B6D4 100%)',
    winFormsPrimaryRgb: '16, 185, 129',
    winFormsSecondaryRgb: '6, 182, 212',
  },
};

export interface PanelFeaturesState {
  // Aim Tab
  aimbotMaster: boolean;
  hookAdb: boolean;
  noRecoil: boolean;
  noReload: boolean;
  ignoreKnock: boolean;
  aimFov: number; // 10 - 360

  // Visuals Tab
  espLine: boolean;
  espBox: boolean;
  espFillBox: boolean;
  espName: boolean;
  espHealth: boolean;
  espSkeleton: boolean;
  espMiniMap: boolean;
  streamerMode: boolean;

  // Brutal Tab
  spinbotEnabled: boolean;
  spinbotSpeed: number; // 0 - 100
  flyHack: boolean;
  enemyPull: boolean;
  fastFireEnabled: boolean;
  fastFireRate: number; // 1.0 - 5.0
}

export interface PanelStyleConfig {
  brandPrefix: string;
  brandHighlight: string;
  subtitle: string;
  footerTagline: string;
  themeId: ThemePresetId;
  cornerRadius: number;
  glowIntensity: number;
  compactMode: boolean;
}

export type CSharpFramework = 'winforms' | 'wpf';
