/**
 * Premium Editorial Color Palette
 * Inspired by Apple, Linear, Vercel design principles
 * Supporting light and dark modes with proper contrast
 */

export const colors = {
  light: {
    // Neutral palette
    background: '#ffffff',
    surface: '#fafafa',
    surfaceElevated: '#f5f5f5',
    border: '#e5e5e5',
    borderSecondary: '#f0f0f0',
    text: '#000000',
    textSecondary: '#666666',
    textTertiary: '#999999',
    
    // Accent color - Electric Blue (professional, premium)
    primary: '#0066ff',
    primaryHover: '#0052cc',
    primaryPressed: '#0040a0',
    primaryLight: '#e6f2ff',
    
    // Semantic colors
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#DC2626',
    info: '#0066ff',
    
    // Overlay & feedback
    overlay: 'rgba(0, 0, 0, 0.5)',
    overlayLight: 'rgba(0, 0, 0, 0.1)',
  },
  
  dark: {
    // Neutral palette - Pure black dark mode (no blue tint)
    background: '#000000',
    surface: '#0f0f0f',
    surfaceElevated: '#1a1a1a',
    border: '#27272a',
    borderSecondary: '#1f1f23',
    text: '#ffffff',
    textSecondary: '#a0a0a0',
    textTertiary: '#707070',
    
    // Accent color - Electric Blue (same as light for consistency)
    primary: '#0066ff',
    primaryHover: '#1a75ff',
    primaryPressed: '#0052cc',
    primaryLight: 'rgba(0, 102, 255, 0.15)',
    
    // Semantic colors
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#DC2626',
    info: '#0066ff',
    
    // Overlay & feedback
    overlay: 'rgba(0, 0, 0, 0.8)',
    overlayLight: 'rgba(255, 255, 255, 0.1)',
  },
};

// Type for theme variant
export type ThemeMode = 'light' | 'dark';
export type ColorScheme = typeof colors.light;
