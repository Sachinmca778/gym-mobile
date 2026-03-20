/**
 * Responsive Design Utilities
 * Breakpoints and helpers for mobile-first design
 */

import { useWindowDimensions } from 'react-native';

export const breakpoints = {
  mobile: 480,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
};

export const useResponsive = () => {
  const { width, height } = useWindowDimensions();

  return {
    width,
    height,
    isSmallMobile: width < 375,
    isMobile: width < breakpoints.mobile,
    isTablet: width >= breakpoints.tablet && width < breakpoints.desktop,
    isDesktop: width >= breakpoints.desktop,
    isLandscape: width > height,
    isPortrait: height >= width,
  };
};

/**
 * Get screen padding based on device width
 */
export const getScreenPadding = (width: number): number => {
  if (width >= breakpoints.desktop) return 32;
  if (width >= breakpoints.tablet) return 24;
  return 16;
};

/**
 * Get column count for grid layouts
 */
export const getColumnCount = (width: number): number => {
  if (width >= breakpoints.desktop) return 3;
  if (width >= breakpoints.tablet) return 2;
  return 1;
};

/**
 * Get font size adjustment based on device
 */
export const getResponsiveFontSize = (baseSize: number, width: number): number => {
  if (width >= breakpoints.desktop) {
    return baseSize * 1.1;
  }
  if (width >= breakpoints.tablet) {
    return baseSize * 1.05;
  }
  return baseSize;
};

/**
 * Safe area bottom padding for notched devices
 */
export const useBottomInset = (insets: { bottom: number }): number => {
  return insets.bottom > 0 ? insets.bottom : 16;
};
