import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'tertiary' | 'title' | 'subtitle' | 'caption';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

export function ThemedText({ 
  style, 
  variant = 'default',
  weight = 'normal',
  ...props 
}: ThemedTextProps) {
  const theme = useTheme();
  
  const color = {
    default: theme.text,
    secondary: theme.textSecondary,
    tertiary: theme.textTertiary,
    title: theme.text,
    subtitle: theme.textSecondary,
    caption: theme.textTertiary,
  }[variant];
  
  const fontSize = {
    default: 16,
    secondary: 16,
    tertiary: 14,
    title: 24,
    subtitle: 18,
    caption: 12,
  }[variant];
  
  const fontWeight = {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  }[weight];

  return (
    <Text 
      style={[{ color, fontSize, fontWeight }, style]} 
      {...props} 
    />
  );
}