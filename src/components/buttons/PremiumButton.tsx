import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
  GestureResponderEvent,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { spacing, typography, shadows, opacity } from '../../theme';
import { createButtonBase } from '../../theme/styles';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface PremiumButtonProps {
  onPress: (event: GestureResponderEvent) => void;
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
  style,
  textStyle,
}) => {
  const { colors: themeColors, isDark } = useTheme();
  const [isPressed, setIsPressed] = useState(false);

  // Height based on size
  const sizeConfig = {
    sm: { height: 36, paddingHorizontal: spacing.padding.md },
    md: { height: 44, paddingHorizontal: spacing.padding.base },
    lg: { height: 52, paddingHorizontal: spacing.padding.lg },
  };

  // Background and text colors based on variant
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: themeColors.primary,
          textColor: '#ffffff',
        };
      case 'secondary':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: themeColors.border,
          textColor: themeColors.text,
        };
      case 'tertiary':
        return {
          backgroundColor: 'transparent',
          textColor: themeColors.primary,
        };
      case 'danger':
        return {
          backgroundColor: themeColors.danger,
          textColor: '#ffffff',
        };
      default:
        return {
          backgroundColor: themeColors.primary,
          textColor: '#ffffff',
        };
    }
  };

  const variantStyles = getVariantStyles();

  const buttonStyle: ViewStyle = {
    ...createButtonBase(),
    height: sizeConfig[size].height,
    paddingHorizontal: sizeConfig[size].paddingHorizontal,
    width: fullWidth ? '100%' : 'auto',
    backgroundColor: variantStyles.backgroundColor,
    borderWidth: variantStyles.borderWidth || 0,
    borderColor: variantStyles.borderColor,
    opacity: disabled || loading ? opacity.disabled : 1,
    ...(isPressed && !disabled && variant === 'primary' && {
      backgroundColor: themeColors.primaryPressed,
    }),
    ...(!disabled && !loading && shadows.sm),
    ...style,
  };

  const textColorStyle: TextStyle = {
    ...typography.bodyEmphasized,
    color: variantStyles.textColor,
    ...textStyle,
  };

  const handlePressIn = () => {
    if (!disabled && !loading) {
      setIsPressed(true);
    }
  };

  const handlePressOut = () => {
    setIsPressed(false);
  };

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled || loading}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          color={variantStyles.textColor}
          size={size === 'sm' ? 'small' : 'large'}
        />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.gap.sm }}>
          {icon}
          <Text style={textColorStyle}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
