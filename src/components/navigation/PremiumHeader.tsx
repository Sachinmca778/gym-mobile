import React from 'react';
import { View, Text, ViewStyle, TextStyle, TouchableOpacity, GestureResponderEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { spacing, typography, shadows } from '../../theme';

interface PremiumHeaderProps {
  title?: string;
  subtitle?: string;
  leftAction?: {
    icon: React.ReactNode;
    onPress: (event: GestureResponderEvent) => void;
  };
  rightAction?: {
    icon: React.ReactNode;
    onPress: (event: GestureResponderEvent) => void;
  };
  centerContent?: React.ReactNode;
  style?: ViewStyle;
}

export const PremiumHeader: React.FC<PremiumHeaderProps> = ({
  title,
  subtitle,
  leftAction,
  rightAction,
  centerContent,
  style,
}) => {
  const { colors: themeColors } = useTheme();

  const headerContainerStyle: ViewStyle = {
    backgroundColor: themeColors.background,
    borderBottomWidth: 1,
    borderBottomColor: themeColors.border,
    ...shadows.sm,
  };

  const headerContentStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.padding.base,
    paddingVertical: spacing.padding.md,
    minHeight: 56,
  };

  const titleStyle: TextStyle = {
    ...typography.h3,
    color: themeColors.text,
    marginBottom: subtitle ? spacing.margin.xs : 0,
  };

  const subtitleStyle: TextStyle = {
    ...typography.bodySmall,
    color: themeColors.textSecondary,
  };

  const actionButtonStyle: ViewStyle = {
    padding: spacing.padding.sm,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
    minWidth: 44,
  };

  return (
    <SafeAreaView style={headerContainerStyle} edges={['top', 'left', 'right']}>
      <View style={headerContentStyle}>
        {/* Left Action */}
        {leftAction ? (
          <TouchableOpacity style={actionButtonStyle} onPress={leftAction.onPress}>
            {leftAction.icon}
          </TouchableOpacity>
        ) : (
          <View style={{ width: 44 }} />
        )}

        {/* Center Content */}
        {centerContent ? (
          centerContent
        ) : (
          <View style={{ flex: 1, alignItems: 'center' }}>
            {title && <Text style={titleStyle}>{title}</Text>}
            {subtitle && <Text style={subtitleStyle}>{subtitle}</Text>}
          </View>
        )}

        {/* Right Action */}
        {rightAction ? (
          <TouchableOpacity style={actionButtonStyle} onPress={rightAction.onPress}>
            {rightAction.icon}
          </TouchableOpacity>
        ) : (
          <View style={{ width: 44 }} />
        )}
      </View>
    </SafeAreaView>
  );
};
