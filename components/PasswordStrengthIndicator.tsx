import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme/colors';

interface PasswordStrengthIndicatorProps {
  password: string;
}

function calculatePasswordStrength(password: string): 'weak' | 'fair' | 'strong' {
  if (password.length < 6) return 'weak';
  if (password.length < 10) return 'fair';
  if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[^a-zA-Z0-9]/.test(password)) {
    return 'strong';
  }
  return 'fair';
}

export function PasswordStrengthIndicator({ password }: PasswordStrengthIndicatorProps) {
  if (!password) return null;

  const strength = calculatePasswordStrength(password);
  const strengthMap = {
    weak: { label: 'Weak', color: colors.error },
    fair: { label: 'Fair', color: colors.accent },
    strong: { label: 'Strong', color: colors.success },
  };

  const { label, color } = strengthMap[strength];
  const fillWidth = strength === 'weak' ? 33 : strength === 'fair' ? 66 : 100;

  return (
    <View style={styles.container}>
      <View style={styles.barContainer}>
        <View style={[styles.barFill, { width: `${fillWidth}%`, backgroundColor: color }]} />
      </View>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
  },
  barContainer: {
    height: 4,
    backgroundColor: colors.gray200,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: spacing.xs,
  },
  barFill: {
    height: '100%',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
  },
});
