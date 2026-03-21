/**
 * Premium Typography System
 * Major Third scale (1.25x multiplier)
 * Using Inter/Geist-style clean geometric sans-serif
 */

import { TextStyle } from 'react-native';

export const typography = {
  // Heading 1: 28px, fontWeight 700, tight tracking
  h1: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 36,
    letterSpacing: -0.5, // -0.04em
  } as TextStyle,
  
  // Heading 2: 22px, fontWeight 700
  h2: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    letterSpacing: -0.4, // -0.03em
  } as TextStyle,
  
  // Heading 3: 18px, fontWeight 700
  h3: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
    letterSpacing: -0.3, // -0.02em
  } as TextStyle,
  
  // Heading 4: 16px, fontWeight 700
  h4: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 24,
    letterSpacing: 0,
  } as TextStyle,
  
  // Body: 16px regular, relaxed line-height
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    letterSpacing: 0,
  } as TextStyle,
  
  // Body Emphasized: 16px, fontWeight 600
  bodyEmphasized: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
    letterSpacing: 0,
  } as TextStyle,
  
  // Body Small: 14px regular
  bodySmall: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    letterSpacing: 0,
  } as TextStyle,
  
  // Body Small Emphasized: 14px, fontWeight 600
  bodySmallEmphasized: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    letterSpacing: 0,
  } as TextStyle,
  
  // Caption: 12px, secondary text
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    letterSpacing: 0,
  } as TextStyle,
  
  // Caption Emphasized: 12px, fontWeight 600
  captionEmphasized: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
    letterSpacing: 0,
  } as TextStyle,
  
  // Overline: All caps, small text
  overline: {
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 16,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  } as TextStyle,
};

/**
 * Font family setup
 * Should be configured in the App or theme provider
 * Default to system fonts if custom fonts not available
 */
export const fontFamily = {
  primary: 'System', // Falls back to appropriate system font per platform
  mono: 'Menlo', // iOS, falls back to monospace on Android
};
