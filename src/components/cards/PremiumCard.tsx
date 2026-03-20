import React from 'react';
import { View, ViewStyle, GestureResponderEvent, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { spacing, shadows } from '../../theme';

interface PremiumCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  variant?: 'default' | 'elevated';
  padding?: number;
}

export const PremiumCard: React.FC<PremiumCardProps> = ({
  children,
  style,
  onPress,
  disabled = false,
  variant = 'default',
  padding = spacing.padding.base,
}) => {
  const { colors: themeColors } = useTheme();

  const cardStyle: ViewStyle = {
    backgroundColor: themeColors.surface,
    borderWidth: 1,
    borderColor: themeColors.border,
    borderRadius: spacing.radius.lg,
    padding,
    ...(variant === 'elevated' && shadows.md),
    ...style,
  };

  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyle}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.7}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
};
