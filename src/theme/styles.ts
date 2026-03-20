/**
 * Reusable Style Constants
 * Common patterns and utilities for consistent design
 */

import { ViewStyle, TextStyle } from 'react-native';
import { spacing } from './spacing';
import { colors } from './colors';

export const shadows = {
  none: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  } as ViewStyle,
  
  // Subtle elevation for cards
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  } as ViewStyle,
  
  // Medium elevation
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  } as ViewStyle,
  
  // Large elevation for modals
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  } as ViewStyle,
};

export const borders = {
  thin: {
    borderWidth: 1,
  } as ViewStyle,
  
  light: (colorValue: string) => ({
    borderWidth: 1,
    borderColor: colorValue,
  } as ViewStyle),
};

export const opacity = {
  disabled: 0.5,
  secondary: 0.7,
  hover: 0.08,
  pressed: 0.12,
};

export const flexCenter = {
  justifyContent: 'center',
  alignItems: 'center',
} as ViewStyle;

export const flexBetween = {
  justifyContent: 'space-between',
  alignItems: 'center',
} as ViewStyle;

export const flexColumn = {
  flexDirection: 'column',
} as ViewStyle;

export const flexRow = {
  flexDirection: 'row',
} as ViewStyle;

export const absoluteFill = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
} as ViewStyle;

/**
 * Create a container with consistent padding
 */
export const createScreenContainer = (isTablet: boolean = false) => ({
  flex: 1,
  paddingHorizontal: isTablet ? spacing.screenPadding.tablet : spacing.screenPadding.mobile,
  paddingVertical: spacing.screenPadding.mobile,
} as ViewStyle);

/**
 * Create a card with proper styling
 */
export const createCard = (isDark: boolean) => ({
  backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
  borderWidth: 1,
  borderColor: isDark ? colors.dark.border : colors.light.border,
  borderRadius: spacing.radius.lg,
  padding: spacing.padding.base,
  ...shadows.sm,
} as ViewStyle);

/**
 * Create a button base style
 */
export const createButtonBase = () => ({
  minHeight: 44,
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: spacing.radius.lg,
  flexDirection: 'row',
  gap: spacing.gap.sm,
} as ViewStyle);

/**
 * Input focus border color
 */
export const createInputFocus = (isDark: boolean, accentColor: string) => ({
  borderWidth: 2,
  borderColor: accentColor,
  backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
} as ViewStyle);
