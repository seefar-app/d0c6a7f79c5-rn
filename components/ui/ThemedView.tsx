import { View, ViewProps } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedViewProps extends ViewProps {
  variant?: 'default' | 'secondary' | 'card' | 'elevated';
}

export function ThemedView({ 
  style, 
  variant = 'default', 
  ...props 
}: ThemedViewProps) {
  const theme = useTheme();
  
  const backgroundColor = {
    default: theme.background,
    secondary: theme.backgroundSecondary,
    card: theme.card,
    elevated: theme.cardElevated,
  }[variant];

  return (
    <View 
      style={[{ backgroundColor }, style]} 
      {...props} 
    />
  );
}