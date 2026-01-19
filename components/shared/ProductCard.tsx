import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInDown,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { Product } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Shadows } from '@/constants/Colors';
import { useStore } from '@/store/useStore';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  index?: number;
  variant?: 'grid' | 'list';
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ProductCard({
  product,
  onPress,
  index = 0,
  variant = 'grid',
}: ProductCardProps) {
  const theme = useTheme();
  const scale = useSharedValue(1);
  const { favorites, toggleFavorite } = useStore();
  const isFavorite = favorites.includes(product.id);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handleFavorite = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(product.id);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  if (variant === 'list') {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        entering={FadeInDown.delay(index * 50).duration(400)}
        style={[
          animatedStyle,
          styles.listContainer,
          { backgroundColor: theme.card },
          Shadows.md,
        ]}
      >
        <Image
          source={{ uri: product.images[0] }}
          style={styles.listImage}
          contentFit="cover"
        />
        <View style={styles.listContent}>
          <Text
            style={[styles.listTitle, { color: theme.text }]}
            numberOfLines={2}
          >
            {product.title}
          </Text>
          <View style={styles.sellerRow}>
            <Text style={[styles.sellerName, { color: theme.textSecondary }]}>
              {product.sellerName}
            </Text>
            {product.sellerVerified && (
              <Ionicons name="checkmark-circle" size={14} color="#3b82f6" />
            )}
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.price, { color: theme.tint }]}>
              ${product.price}
            </Text>
            {product.originalPrice && (
              <Text style={[styles.originalPrice, { color: theme.textTertiary }]}>
                ${product.originalPrice}
              </Text>
            )}
          </View>
        </View>
        <Pressable onPress={handleFavorite} style={styles.favoriteButton}>
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? '#ef4444' : theme.icon}
          />
        </Pressable>
      </AnimatedPressable>
    );
  }

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      entering={FadeInDown.delay(index * 50).duration(400)}
      style={[
        animatedStyle,
        styles.gridContainer,
        { backgroundColor: theme.card },
        Shadows.md,
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.images[0] }}
          style={styles.gridImage}
          contentFit="cover"
        />
        {discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{discount}%</Text>
          </View>
        )}
        <Pressable onPress={handleFavorite} style={styles.favoriteOverlay}>
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={20}
            color={isFavorite ? '#ef4444' : '#ffffff'}
          />
        </Pressable>
      </View>
      <View style={styles.gridContent}>
        <Text
          style={[styles.gridTitle, { color: theme.text }]}
          numberOfLines={2}
        >
          {product.title}
        </Text>
        <View style={styles.conditionRow}>
          <Badge
            text={product.condition}
            variant={product.condition === 'new' ? 'success' : 'golden'}
            size="sm"
          />
        </View>
        <View style={styles.priceContainer}>
          <Text style={[styles.gridPrice, { color: theme.tint }]}>
            ${product.price}
          </Text>
          {product.originalPrice && (
            <Text
              style={[styles.gridOriginalPrice, { color: theme.textTertiary }]}
            >
              ${product.originalPrice}
            </Text>
          )}
        </View>
        <View style={styles.locationRow}>
          <Ionicons
            name="location-outline"
            size={12}
            color={theme.textTertiary}
          />
          <Text style={[styles.locationText, { color: theme.textTertiary }]}>
            {product.location.city}
          </Text>
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    width: '48%',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  imageContainer: {
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: 140,
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#ef4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  discountText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  favoriteOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 6,
    borderRadius: 20,
  },
  gridContent: {
    padding: 12,
  },
  gridTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  conditionRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  gridPrice: {
    fontSize: 18,
    fontWeight: '700',
  },
  gridOriginalPrice: {
    fontSize: 14,
    marginLeft: 6,
    textDecorationLine: 'line-through',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 12,
    marginLeft: 4,
  },
  listContainer: {
    flexDirection: 'row',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    padding: 12,
  },
  listImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
  },
  listContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  sellerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sellerName: {
    fontSize: 13,
    marginRight: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
  },
  originalPrice: {
    fontSize: 14,
    marginLeft: 8,
    textDecorationLine: 'line-through',
  },
  favoriteButton: {
    padding: 8,
    justifyContent: 'center',
  },
});