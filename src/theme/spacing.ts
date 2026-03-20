/**
 * Spacing System
 * Base unit: 4px
 * Consistent scale: 4, 8, 12, 16, 24, 32, 48, 64, 96
 */

export const spacing = {
  // Base units
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
  huge: 96,
  
  // Semantic spacing
  screenPadding: {
    mobile: 16,
    tablet: 24,
    desktop: 32,
  },
  
  sectionGap: {
    vertical: 24,
    verticalLarge: 32,
  },
  
  componentGap: {
    small: 8,
    medium: 12,
    large: 16,
  },
  
  // Common combinations
  padding: {
    none: 0,
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 24,
    xl: 32,
  },
  
  margin: {
    none: 0,
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 24,
    xl: 32,
  },
  
  gap: {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 24,
  },
  
  // Border radius
  radius: {
    none: 0,
    sm: 4,
    md: 6,
    lg: 8,
    xl: 12,
    full: 9999,
  },
};
