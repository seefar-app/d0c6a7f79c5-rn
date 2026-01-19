import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

interface CategoryPillProps {
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  isSelected: boolean;
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function CategoryPill({
  name,
  icon,
  isSelected,
  onPress,
}: CategoryPillProps) {
  const theme = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSpring(0.9, {}, () => {
      scale.value = withSpring(1);
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        animatedStyle,
        styles.pill,
        {
          backgroundColor: isSelected ? theme.tint : theme.backgroundSecondary,
          borderColor: isSelected ? theme.tint : theme.border,
        },
      ]}
    >
      <Ionicons
        name={icon}
        size={18}
        color={isSelected ? '#ffffff' : theme.icon}
      />
      <Text
        style={[
          styles.text,
          { color: isSelected ? '#ffffff' : theme.text },
        ]}
      >
        {name}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 24,
    marginRight: 10,
    borderWidth: 1,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
});