import { useApp } from '../store/AppContext';
import { dark, light, type Palette } from '../theme/tokens';

export const usePalette = (): Palette & { brandDark: string; brandLight: string } => {
  const { theme } = useApp();
  const base = theme === 'dark' ? dark : light;
  return { ...base, brandDark: base.brandDeep, brandLight: base.lavender };
};
