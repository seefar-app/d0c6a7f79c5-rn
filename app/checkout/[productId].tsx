import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Gradients, Shadows } from '@/constants/Colors';

const paymentMethods = [
  { id: 'card', name: 'Credit Card', icon: 'card', last4: '4242' },
  { id: 'paypal', name: 'PayPal', icon: 'logo-paypal', email: 'alex@email.com' },
  { id: 'apple', name: 'Apple Pay', icon: 'logo-apple' },
];

export default function CheckoutScreen() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { products, createOrder, user } = useStore();
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [promoCode, setPromoCode] = useState('');

  const product = useMemo(
    () => products.find((p) => p.id === productId),
    [products, productId]
  );

  const shipping = 9.99;
  const tax = product ? product.price * 0.08 : 0;
  const total = product ? product.price + shipping + tax : 0;

  const handlePlaceOrder = async () => {
    if (!product || !user) return;
    
    setIsProcessing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const order = createOrder({
      buyerId: user.id,
      sellerId: product.sellerId,
      productId: product.id,
      product,
      quantity: 1,
      totalPrice: total,
      status: 'pending',
      paymentMethod: selectedPayment as any,
      shippingAddress: {
        id: 'addr-1',
        name: user.name,
        street: '123 Market Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94102',
        country: 'USA',
        phone: user.phone || '+1 555-0123',
        isDefault: true,
      },
    });
    
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsProcessing(false);
    router.replace(`/orders/${order.id}`);
  };

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.text }}>Product not found</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <LinearGradient colors={Gradients.goldenHour} style={styles.header}>
        <View style={[styles.headerContent, { paddingTop: insets.top + 8 }]}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="close" size={24} color="#ffffff" />
          </Pressable>
          <Text style={styles.headerTitle}>Checkout</Text>
          <View style={{ width: 44 }} />
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 120 },
        ]}
      >
        {/* Order Summary */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Order Summary
          </Text>
          <Card variant="elevated">
            <View style={styles.productRow}>
              <Image
                source={{ uri: product.images[0] }}
                style={styles.productImage}
                contentFit="cover"
              />
              <View style={styles.productInfo}>
                <Text style={[styles.productTitle, { color: theme.text }]} numberOfLines={2}>
                  {product.title}
                </Text>
                <Badge text={product.condition} variant="golden" size="sm" />
                <Text style={[styles.productPrice, { color: theme.tint }]}>
                  ${product.price}
                </Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Shipping Address */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Shipping Address
          </Text>
          <Card variant="outline" onPress={() => {}}>
            <View style={styles.addressRow}>
              <View style={[styles.addressIcon, { backgroundColor: theme.tintLight }]}>
                <Ionicons name="location" size={20} color={theme.tint} />
              </View>
              <View style={styles.addressInfo}>
                <Text style={[styles.addressName, { color: theme.text }]}>
                  {user?.name || 'Add Address'}
                </Text>
                <Text style={[styles.addressText, { color: theme.textSecondary }]}>
                  123 Market Street, San Francisco, CA 94102
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textTertiary} />
            </View>
          </Card>
        </Animated.View>

        {/* Payment Method */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Payment Method
          </Text>
          <View style={styles.paymentMethods}>
            {paymentMethods.map((method) => (
              <Card
                key={method.id}
                variant={selectedPayment === method.id ? 'elevated' : 'outline'}
                onPress={() => setSelectedPayment(method.id)}
                style={[
                  styles.paymentCard,
                  selectedPayment === method.id && {
                    borderWidth: 2,
                    borderColor: theme.tint,
                  },
                ]}
              >
                <View style={styles.paymentRow}>
                  <View style={[styles.paymentIcon, { backgroundColor: theme.backgroundTertiary }]}>
                    <Ionicons name={method.icon as any} size={24} color={theme.text} />
                  </View>
                  <View style={styles.paymentInfo}>
                    <Text style={[styles.paymentName, { color: theme.text }]}>
                      {method.name}
                    </Text>
                    {method.last4 && (
                      <Text style={[styles.paymentDetail, { color: theme.textSecondary }]}>
                        •••• {method.last4}
                      </Text>
                    )}
                    {method.email && (
                      <Text style={[styles.paymentDetail, { color: theme.textSecondary }]}>
                        {method.email}
                      </Text>
                    )}
                  </View>
                  {selectedPayment === method.id && (
                    <Ionicons name="checkmark-circle" size={24} color={theme.tint} />
                  )}
                </View>
              </Card>
            ))}
          </View>
        </Animated.View>

        {/* Promo Code */}
        <Animated.View entering={FadeInDown.delay(400).duration(400)}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Promo Code
          </Text>
          <View style={styles.promoRow}>
            <View style={[styles.promoInput, { backgroundColor: theme.backgroundSecondary }]}>
              <Ionicons name="ticket-outline" size={20} color={theme.icon} />
              <TextInput
                style={[styles.promoTextInput, { color: theme.text }]}
                placeholder="Enter code"
                placeholderTextColor={theme.textTertiary}
                value={promoCode}
                onChangeText={setPromoCode}
              />
            </View>
            <Button title="Apply" onPress={() => {}} variant="secondary" size="md" />
          </View>
        </Animated.View>

        {/* Price Breakdown */}
        <Animated.View entering={FadeInUp.delay(500).duration(400)}>
          <Card variant="elevated" style={styles.priceCard}>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: theme.textSecondary }]}>
                Subtotal
              </Text>
              <Text style={[styles.priceValue, { color: theme.text }]}>
                ${product.price.toFixed(2)}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: theme.textSecondary }]}>
                Shipping
              </Text>
              <Text style={[styles.priceValue, { color: theme.text }]}>
                ${shipping.toFixed(2)}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: theme.textSecondary }]}>
                Tax (8%)
              </Text>
              <Text style={[styles.priceValue, { color: theme.text }]}>
                ${tax.toFixed(2)}
              </Text>
            </View>
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <View style={styles.priceRow}>
              <Text style={[styles.totalLabel, { color: theme.text }]}>Total</Text>
              <Text style={[styles.totalValue, { color: theme.tint }]}>
                ${total.toFixed(2)}
              </Text>
            </View>
          </Card>
        </Animated.View>
      </ScrollView>

      {/* Place Order Button */}
      <LinearGradient
        colors={['transparent', theme.background, theme.background]}
        style={[styles.bottomAction, { paddingBottom: insets.bottom + 16 }]}
      >
        <View style={styles.secureRow}>
          <Ionicons name="shield-checkmark" size={16} color={theme.success.light} />
          <Text style={[styles.secureText, { color: theme.textSecondary }]}>
            Secure checkout powered by Stripe
          </Text>
        </View>
        <Button
          title={isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
          onPress={handlePlaceOrder}
          variant="primary"
          size="lg"
          fullWidth
          loading={isProcessing}
          disabled={isProcessing}
          icon="lock-closed"
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 8,
  },
  productRow: {
    flexDirection: 'row',
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  productInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  productTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 6,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addressInfo: {
    flex: 1,
    marginLeft: 12,
  },
  addressName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
  },
  paymentMethods: {
    gap: 10,
  },
  paymentCard: {
    padding: 14,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  paymentName: {
    fontSize: 16,
    fontWeight: '600',
  },
  paymentDetail: {
    fontSize: 13,
    marginTop: 2,
  },
  promoRow: {
    flexDirection: 'row',
    gap: 12,
  },
  promoInput: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  promoTextInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 14,
    marginLeft: 10,
  },
  priceCard: {
    marginTop: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 15,
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  bottomAction: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  secureText: {
    fontSize: 12,
    marginLeft: 6,
  },
});