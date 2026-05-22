import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';

interface AvatarCircleProps {
  size?: 'sm' | 'md' | 'lg';
  photoUrl?: string;
  initials?: string;
  backgroundColor?: string;
}

export function AvatarCircle({
  size = 'md',
  photoUrl,
  initials = 'U',
  backgroundColor = colors.primary,
}: AvatarCircleProps) {
  const sizeMap = {
    sm: 40,
    md: 80,
    lg: 120,
  };

  const dimension = sizeMap[size];
  const fontSize = size === 'sm' ? 14 : size === 'md' ? 24 : 40;

  if (photoUrl) {
    return (
      <Image
        source={{ uri: photoUrl }}
        style={{
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
        }}
      />
    );
  }

  return (
    <View
      style={[
        styles.avatar,
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
          backgroundColor,
        },
      ]}
    >
      <Text style={[styles.text, { fontSize }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontWeight: '600',
    color: colors.white,
  },
});
