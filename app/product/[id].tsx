import React, { useMemo, useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Gradients, Shadows } from '@/constants/Colors';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const IMAGE_HEIGHT = SCREEN_HEIGHT * 0.45;

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { products, favorites, toggleFavorite, addToCart } = useStore();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const scrollY = useSharedValue(0);

  const product = useMemo(
    () => products.find((p) => p.id === id),
    [products, id]
  );

  const isFavorite = favorites.includes(id || '');
  const discount = product?.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, IMAGE_HEIGHT - 100], [0, 1]),
  }));

  const handleFavorite = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(id || '');
  };

  const handleAddToCart = () => {
    if (product) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      addToCart(product);
      bottomSheetRef.current?.expand();
    }
  };

  const handleBuyNow = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(`/checkout/${id}`);
  };

  const handleContactSeller = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // Navigate to messages
    router.push('/(tabs)/messages');
  };

  const handleSheetClose = useCallback(() => {
    bottomSheetRef.current?.close();
  }, []);

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.text }}>Product not found</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Animated Header */}
      <Animated.View
        style={[
          styles.animatedHeader,
          headerStyle,
          {
            backgroundColor: theme.background,
            paddingTop: insets.top,
            borderBottomColor: theme.border,
          },
        ]}
      >
        <Text style={[styles.headerTitle, { color: theme.text }]} numberOfLines={1}>
          {product.title}
        </Text>
      </Animated.View>

      {/* Fixed Top Buttons */}
      <View style={[styles.topButtons, { top: insets.top + 8 }]}>
        <Pressable
          onPress={() => router.back()}
          style={[styles.iconButton, { backgroundColor: 'rgba(0,0,0,0.3)' }]}
        >
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </Pressable>
        <View style={styles.topButtonsRight}>
          <Pressable
            onPress={() => {}}
            style={[styles.iconButton, { backgroundColor: 'rgba(0,0,0,0.3)' }]}
          >
            <Ionicons name="share-outline" size={22} color="#ffffff" />
          </Pressable>
          <Pressable
            onPress={handleFavorite}
            style={[styles.iconButton, { backgroundColor: 'rgba(0,0,0,0.3)' }]}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorite ? '#ef4444' : '#ffffff'}
            />
          </Pressable>
        </View>
      </View>

      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.images[selectedImageIndex] }}
            style={styles.mainImage}
            contentFit="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.4)']}
            style={styles.imageGradient}
          />
          
          {/* Image Indicators */}
          {product.images.length > 1 && (
            <View style={styles.imageIndicators}>
              {product.images.map((_, index) => (
                <Pressable
                  key={index}
                  onPress={() => setSelectedImageIndex(index)}
                  style={[
                    styles.indicator,
                    index === selectedImageIndex && styles.indicatorActive,
                  ]}
                />
              ))}
            </View>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <View style={styles.discountBadge}>
              <LinearGradient
                colors={['#ef4444', '#dc2626']}
                style={styles.discountGradient}
              >
                <Text style={styles.discountText}>-{discount}%</Text>
              </LinearGradient>
            </View>
          )}
        </View>

        {/* Product Info */}
        <Animated.View
          entering={FadeInUp.delay(200).duration(600)}
          style={styles.contentContainer}
        >
          {/* Title & Price */}
          <View style={styles.titleSection}>
            <View style={styles.titleRow}>
              <Badge
                text={product.condition}
                variant={product.condition === 'new' ? 'success' : 'golden'}
              />
              <View style={styles.viewsRow}>
                <Ionicons name="eye-outline" size={14} color={theme.textTertiary} />
                <Text style={[styles.viewsText, { color: theme.textTertiary }]}>
                  {product.views} views
                </Text>
              </View>
            </View>
            <Text style={[styles.title, { color: theme.text }]}>
              {product.title}
            </Text>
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

          {/* Seller Card */}
          <Animated.View entering={FadeInDown.delay(300).duration(400)}>
            <Card
              variant="elevated"
              onPress={handleContactSeller}
              style={styles.sellerCard}
            >
              <View style={styles.sellerRow}>
                <Avatar
                  source={product.sellerAvatar}
                  name={product.sellerName}
                  size="lg"
                  verified={product.sellerVerified}
                />
                <View style={styles.sellerInfo}>
                  <View style={styles.sellerNameRow}>
                    <Text style={[styles.sellerName, { color: theme.text }]}>
                      {product.sellerName}
                    </Text>
                    {product.sellerVerified && (
                      <Ionicons name="checkmark-circle" size={16} color="#3b82f6" />
                    )}
                  </View>
                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={14} color="#fbbf24" />
                    <Text style={[styles.rating, { color: theme.text }]}>
                      {product.sellerRating}
                    </Text>
                    <Text style={[styles.ratingLabel, { color: theme.textSecondary }]}>
                      seller rating
                    </Text>
                  </View>
                </View>
                <View style={[styles.contactButton, { backgroundColor: theme.tintLight }]}>
                  <Ionicons name="chatbubble-ellipses" size={20} color={theme.tint} />
                </View>
              </View>
            </Card>
          </Animated.View>

          {/* Description */}
          <Animated.View
            entering={FadeInDown.delay(400).duration(400)}
            style={styles.section}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Description
            </Text>
            <Text style={[styles.description, { color: theme.textSecondary }]}>
              {product.description}
            </Text>
          </Animated.View>

          {/* Details */}
          <Animated.View
            entering={FadeInDown.delay(500).duration(400)}
            style={styles.section}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Details
            </Text>
            <Card variant="outline" padding="none">
              {[
                { label: 'Category', value: product.category },
                { label: 'Condition', value: product.condition },
                { label: 'Location', value: `${product.location.city}, ${product.location.country}` },
                { label: 'Stock', value: `${product.stock} available` },
              ].map((detail, index) => (
                <View
                  key={detail.label}
                  style={[
                    styles.detailRow,
                    index < 3 && { borderBottomWidth: 1, borderBottomColor: theme.border },
                  ]}
                >
                  <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>
                    {detail.label}
                  </Text>
                  <Text style={[styles.detailValue, { color: theme.text }]}>
                    {detail.value}
                  </Text>
                </View>
              ))}
            </Card>
          </Animated.View>
        </Animated.View>
      </Animated.ScrollView>

      {/* Bottom Actions */}
      <LinearGradient
        colors={['transparent', theme.background, theme.background]}
        style={[styles.bottomActions, { paddingBottom: insets.bottom + 16 }]}
      >
        <Button
          title="Add to Cart"
          onPress={handleAddToCart}
          variant="outline"
          icon="cart-outline"
          style={styles.cartButton}
        />
        <Button
          title="Buy Now"
          onPress={handleBuyNow}
          variant="primary"
          icon="flash"
          style={styles.buyButton}
        />
      </LinearGradient>

      {/* Added to Cart Bottom Sheet */}
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={['35%']}
        enablePanDownToClose
        backgroundStyle={{ backgroundColor: theme.card }}
        handleIndicatorStyle={{ backgroundColor: theme.border }}
      >
        <BottomSheetView style={styles.sheetContent}>
          <View style={styles.sheetHeader}>
            <Ionicons name="checkmark-circle" size={48} color={theme.success.light} />
            <Text style={[styles.sheetTitle, { color: theme.text }]}>
              Added to Cart!
            </Text>
            <Text style={[styles.sheetSubtitle, { color: theme.textSecondary }]}>
              {product.title}
            </Text>
          </View>
          <View style={styles.sheetButtons}>
            <Button
              title="Continue Shopping"
              onPress={handleSheetClose}
              variant="outline"
              style={{ flex: 1 }}
            />
            <Button
              title="Checkout"
              onPress={handleBuyNow}
              variant="primary"
              style={{ flex: 1 }}
            />
          </View>
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  animatedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    zIndex: 100,
    justifyContent: 'flex-end',
    paddingHorizontal: 60,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  topButtons: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 101,
  },
  topButtonsRight: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  imageIndicators: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  indicatorActive: {
    backgroundColor: '#ffffff',
    width: 24,
  },
  discountBadge: {
    position: 'absolute',
    top: 100,
    left: 16,
  },
  discountGradient: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  discountText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
  contentContainer: {
    padding: 20,
  },
  titleSection: {
    marginBottom: 20,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  viewsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewsText: {
    fontSize: 12,
    marginLeft: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 28,
    fontWeight: '800',
  },
  originalPrice: {
    fontSize: 18,
    marginLeft: 12,
    textDecorationLine: 'line-through',
  },
  sellerCard: {
    marginBottom: 24,
  },
  sellerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sellerInfo: {
    flex: 1,
    marginLeft: 14,
  },
  sellerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  sellerName: {
    fontSize: 16,
    fontWeight: '700',
    marginRight: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 4,
    marginRight: 4,
  },
  ratingLabel: {
    fontSize: 13,
  },
  contactButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  detailLabel: {
    fontSize: 14,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 24,
    gap: 12,
  },
  cartButton: {
    flex: 1,
  },
  buyButton: {
    flex: 1.5,
  },
  sheetContent: {
    padding: 20,
    alignItems: 'center',
  },
  sheetHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 12,
  },
  sheetSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  sheetButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
});