import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showBadge?: boolean;
  badgeColor?: string;
  verified?: boolean;
  style?: ViewStyle;
}

export function Avatar({
  source,
  name,
  size = 'md',
  showBadge = false,
  badgeColor,
  verified = false,
  style,
}: AvatarProps) {
  const theme = useTheme();

  const sizeMap = {
    xs: 24,
    sm: 32,
    md: 44,
    lg: 56,
    xl: 80,
  };

  const currentSize = sizeMap[size];
  const fontSize = currentSize * 0.4;

  const getInitials = (name?: string) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <View style={[styles.container, style]}>
      {source ? (
        <Image
          source={{ uri: source }}
          style={[
            styles.image,
            {
              width: currentSize,
              height: currentSize,
              borderRadius: currentSize / 2,
            },
          ]}
          contentFit="cover"
        />
      ) : (
        <View
          style={[
            styles.fallback,
            {
              width: currentSize,
              height: currentSize,
              borderRadius: currentSize / 2,
              backgroundColor: theme.tint,
            },
          ]}
        >
          <Text style={[styles.initials, { fontSize, color: '#fff' }]}>
            {getInitials(name)}
          </Text>
        </View>
      )}
      {showBadge && (
        <View
          style={[
            styles.badge,
            {
              backgroundColor: badgeColor || theme.success.light,
              width: currentSize * 0.3,
              height: currentSize * 0.3,
              borderRadius: currentSize * 0.15,
              right: 0,
              bottom: 0,
            },
          ]}
        />
      )}
      {verified && size !== 'xs' && (
        <View
          style={[
            styles.verifiedBadge,
            {
              backgroundColor: '#3b82f6',
              width: currentSize * 0.35,
              height: currentSize * 0.35,
              borderRadius: currentSize * 0.175,
              right: -2,
              bottom: -2,
            },
          ]}
        >
          <Text style={{ color: '#fff', fontSize: currentSize * 0.2 }}>✓</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    backgroundColor: '#e5e5e5',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '600',
  },
  badge: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#fff',
  },
  verifiedBadge: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
});