import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { spacing, typography } from '../../theme';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  containerStyle,
}) => {
  const { colors: themeColors } = useTheme();

  const containerStyle_: ViewStyle = {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.padding.lg,
    paddingVertical: spacing.padding.xxxl,
    ...containerStyle,
  };

  const iconContainerStyle: ViewStyle = {
    marginBottom: spacing.margin.lg,
    opacity: 0.5,
  };

  const titleStyle: TextStyle = {
    ...typography.h3,
    color: themeColors.text,
    marginBottom: description ? spacing.margin.sm : 0,
    textAlign: 'center',
  };

  const descriptionStyle: TextStyle = {
    ...typography.body,
    color: themeColors.textSecondary,
    textAlign: 'center',
    marginBottom: action ? spacing.margin.lg : 0,
    lineHeight: 24,
  };

  return (
    <View style={containerStyle_}>
      {icon && <View style={iconContainerStyle}>{icon}</View>}
      <Text style={titleStyle}>{title}</Text>
      {description && <Text style={descriptionStyle}>{description}</Text>}
      {action && <View style={{ marginTop: spacing.margin.lg }}>{action}</View>}
    </View>
  );
};
