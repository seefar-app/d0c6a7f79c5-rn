import React from 'react';
import { View, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Shadows } from '@/constants/Colors';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onFilterPress?: () => void;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search products...',
  onFilterPress,
}: SearchBarProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.backgroundSecondary },
        Shadows.sm,
      ]}
    >
      <Ionicons name="search-outline" size={20} color={theme.icon} />
      <TextInput
        style={[styles.input, { color: theme.text }]}
        placeholder={placeholder}
        placeholderTextColor={theme.textTertiary}
        value={value}
        onChangeText={onChangeText}
      />
      {onFilterPress && (
        <Pressable onPress={onFilterPress} style={styles.filterButton}>
          <View
            style={[styles.filterIcon, { backgroundColor: theme.tintLight }]}
          >
            <Ionicons name="options-outline" size={18} color={theme.tint} />
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
  },
  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
  },
  filterButton: {
    marginLeft: 10,
  },
  filterIcon: {
    padding: 8,
    borderRadius: 10,
  },
});