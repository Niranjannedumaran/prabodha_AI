import { useWindowDimensions } from 'react-native';

// Tablet breakpoint: ≥768px logical width (iPad portrait and up, Android tablets).
export const useIsTablet = () => useWindowDimensions().width >= 768;
export const useContentWidth = () => {
  const { width } = useWindowDimensions();
  return width >= 768 ? 720 : width;
};
