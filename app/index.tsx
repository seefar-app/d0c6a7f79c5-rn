import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/Button';
import { Gradients } from '@/constants/Colors';
import { useAuthStore } from '@/store/useAuthStore';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const { isAuthenticated } = useAuthStore();
  const shimmer = useSharedValue(0);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated]);

  useEffect(() => {
    shimmer.value = withRepeat(withTiming(1, { duration: 2000 }), -1, true);
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 0.5, 1], [0.6, 1, 0.6]),
  }));

  const handleGetStarted = () => {
    router.push('/(auth)/login');
  };

  const handleSignUp = () => {
    router.push('/(auth)/signup');
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200',
        }}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(217,119,6,0.4)', 'rgba(0,0,0,0.85)']}
          style={styles.gradient}
        >
          <View style={[styles.content, { paddingTop: insets.top + 40 }]}>
            {/* Logo Section */}
            <Animated.View
              entering={FadeInDown.delay(200).duration(800)}
              style={styles.logoSection}
            >
              <Animated.View style={[styles.logoContainer, shimmerStyle]}>
                <LinearGradient
                  colors={Gradients.goldenHour}
                  style={styles.logoGradient}
                >
                  <Ionicons name="storefront" size={40} color="#ffffff" />
                </LinearGradient>
              </Animated.View>
              <Text style={styles.logoText}>Golden Market</Text>
              <Text style={styles.tagline}>
                Where treasures find new homes
              </Text>
            </Animated.View>

            {/* Features */}
            <View style={styles.featuresContainer}>
              {[
                {
                  icon: 'shield-checkmark',
                  title: 'Secure Transactions',
                  delay: 400,
                },
                {
                  icon: 'flash',
                  title: 'Instant Messaging',
                  delay: 500,
                },
                {
                  icon: 'star',
                  title: 'Verified Sellers',
                  delay: 600,
                },
              ].map((feature, index) => (
                <Animated.View
                  key={feature.title}
                  entering={FadeInDown.delay(feature.delay).duration(600)}
                  style={styles.featureItem}
                >
                  <View style={styles.featureIcon}>
                    <Ionicons
                      name={feature.icon as any}
                      size={24}
                      color="#fbbf24"
                    />
                  </View>
                  <Text style={styles.featureText}>{feature.title}</Text>
                </Animated.View>
              ))}
            </View>

            {/* Bottom CTA Section */}
            <Animated.View
              entering={FadeInUp.delay(700).duration(800)}
              style={[styles.ctaSection, { paddingBottom: insets.bottom + 24 }]}
            >
              <Button
                title="Get Started"
                onPress={handleGetStarted}
                variant="primary"
                size="lg"
                fullWidth
                icon="arrow-forward"
                iconPosition="right"
              />
              <View style={styles.signupRow}>
                <Text style={styles.signupText}>New to Golden Market?</Text>
                <Text style={styles.signupLink} onPress={handleSignUp}>
                  Create Account
                </Text>
              </View>
              <Text style={styles.termsText}>
                By continuing, you agree to our Terms of Service and Privacy
                Policy
              </Text>
            </Animated.View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 60,
  },
  logoContainer: {
    marginBottom: 16,
  },
  logoGradient: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 40,
  },
  featureItem: {
    alignItems: 'center',
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(251,191,36,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  featureText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    maxWidth: 80,
  },
  ctaSection: {
    alignItems: 'center',
  },
  signupRow: {
    flexDirection: 'row',
    marginTop: 20,
    marginBottom: 16,
  },
  signupText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
  },
  signupLink: {
    color: '#fbbf24',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  termsText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});