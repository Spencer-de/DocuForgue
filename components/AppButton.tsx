import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, spacing, typography } from '@/theme/colors';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  loading?: boolean;
}

export function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  style,
  textStyle,
  loading = false,
}: AppButtonProps) {
  const buttonStyle = getButtonStyle(variant, size, disabled);
  const buttonTextStyle = getTextStyle(variant, size);

  return (
    <TouchableOpacity
      style={[buttonStyle, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      <Text style={[buttonTextStyle, textStyle]}>{loading ? 'Loading...' : title}</Text>
    </TouchableOpacity>
  );
}

function getButtonStyle(
  variant: 'primary' | 'secondary' | 'destructive' | 'ghost',
  size: 'sm' | 'md' | 'lg',
  disabled: boolean
): ViewStyle {
  const baseStyle: ViewStyle = {
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: disabled ? 0.5 : 1,
  };

  const sizeStyles: Record<string, ViewStyle> = {
    sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, minHeight: 36 },
    md: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg, minHeight: 44 },
    lg: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl, minHeight: 56 },
  };

  const variantStyles: Record<string, ViewStyle> = {
    primary: {
      backgroundColor: colors.primary,
    },
    secondary: {
      backgroundColor: colors.secondaryLight,
      borderWidth: 1,
      borderColor: colors.secondary,
    },
    destructive: {
      backgroundColor: colors.error,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
  };

  return {
    ...baseStyle,
    ...sizeStyles[size],
    ...variantStyles[variant],
  };
}

function getTextStyle(variant: 'primary' | 'secondary' | 'destructive' | 'ghost', size: 'sm' | 'md' | 'lg'): TextStyle {
  const sizeStyles: Record<string, TextStyle> = {
    sm: { fontSize: 14, fontWeight: '600' },
    md: { fontSize: 16, fontWeight: '600' },
    lg: { fontSize: 16, fontWeight: '600' },
  };

  const variantStyles: Record<string, TextStyle> = {
    primary: {
      color: colors.white,
    },
    secondary: {
      color: colors.secondary,
    },
    destructive: {
      color: colors.white,
    },
    ghost: {
      color: colors.primary,
    },
  };

  return {
    ...sizeStyles[size],
    ...variantStyles[variant],
  };
}
