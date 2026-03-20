import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  ViewStyle,
  TextStyle,
  TextInputProps,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { spacing, typography } from '../../theme';
import { createInputFocus } from '../../theme/styles';

interface PremiumInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
}

export const PremiumInput: React.FC<PremiumInputProps> = ({
  label,
  error,
  helperText,
  containerStyle,
  inputStyle,
  rightIcon,
  onRightIconPress,
  editable = true,
  ...textInputProps
}) => {
  const { colors: themeColors, isDark } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const inputContainerStyle: ViewStyle = {
    marginBottom: spacing.margin.base,
    ...containerStyle,
  };

  const inputBoxStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: isFocused ? themeColors.primary : error ? themeColors.danger : themeColors.border,
    borderRadius: spacing.radius.lg,
    paddingHorizontal: spacing.padding.base,
    backgroundColor: isDark ? themeColors.surface : themeColors.surface,
    minHeight: 44,
    ...(error && {
      borderColor: themeColors.danger,
    }),
  };

  const textInputStyle: TextStyle = {
    flex: 1,
    ...typography.body,
    color: themeColors.text,
    paddingVertical: spacing.padding.base,
    paddingHorizontal: 0,
    ...inputStyle,
  };

  const labelStyle: TextStyle = {
    ...typography.bodySmallEmphasized,
    color: themeColors.text,
    marginBottom: spacing.margin.sm,
  };

  const errorStyle: TextStyle = {
    ...typography.caption,
    color: themeColors.danger,
    marginTop: spacing.margin.xs,
  };

  const helperStyle: TextStyle = {
    ...typography.caption,
    color: themeColors.textTertiary,
    marginTop: spacing.margin.xs,
  };

  return (
    <View style={inputContainerStyle}>
      {label && <Text style={labelStyle}>{label}</Text>}

      <View style={inputBoxStyle}>
        <TextInput
          style={textInputStyle}
          placeholderTextColor={themeColors.textTertiary}
          editable={editable}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...textInputProps}
        />
        {rightIcon && (
          <TouchableOpacity onPress={onRightIconPress} disabled={!onRightIconPress}>
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>

      {error && <Text style={errorStyle}>{error}</Text>}
      {helperText && !error && <Text style={helperStyle}>{helperText}</Text>}
    </View>
  );
};
