import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { Gradients, Shadows } from '@/constants/Colors';

type UserRole = 'buyer' | 'seller' | 'both';

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { signup, isLoading } = useAuthStore();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('both');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!name) newErrors.name = 'Name is required';
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Invalid email';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6)
      newErrors.password = 'Min 6 characters required';
    if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords don't match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setStep(2);
    }
  };

  const handleSignup = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const success = await signup({ name, email, password, role });
    if (success) {
      router.replace('/(tabs)');
    }
  };

  const selectRole = (selectedRole: UserRole) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setRole(selectedRole);
  };

  const roles = [
    {
      id: 'buyer' as UserRole,
      title: 'Buyer',
      description: 'Browse and purchase amazing products',
      icon: 'cart',
    },
    {
      id: 'seller' as UserRole,
      title: 'Seller',
      description: 'List and sell your items',
      icon: 'pricetag',
    },
    {
      id: 'both' as UserRole,
      title: 'Both',
      description: 'Buy and sell on the marketplace',
      icon: 'swap-horizontal',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient colors={Gradients.goldenHour} style={styles.header}>
        <View style={[styles.headerContent, { paddingTop: insets.top + 16 }]}>
          <Pressable onPress={() => (step === 1 ? router.back() : setStep(1))}>
            <Ionicons name="arrow-back" size={24} color="#ffffff" />
          </Pressable>
          <View style={styles.stepIndicator}>
            <View
              style={[styles.stepDot, step >= 1 && styles.stepDotActive]}
            />
            <View style={[styles.stepLine, step >= 2 && styles.stepLineActive]} />
            <View
              style={[styles.stepDot, step >= 2 && styles.stepDotActive]}
            />
          </View>
          <View style={{ width: 24 }} />
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: insets.bottom + 24 },
          ]}
        >
          {step === 1 ? (
            <Animated.View entering={FadeInDown.duration(400)}>
              <Text style={[styles.title, { color: theme.text }]}>
                Create Account ✨
              </Text>
              <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                Join thousands of happy buyers and sellers
              </Text>

              <View style={styles.form}>
                <Input
                  label="Full Name"
                  placeholder="John Doe"
                  value={name}
                  onChangeText={setName}
                  icon="person-outline"
                  error={errors.name}
                />

                <Input
                  label="Email"
                  placeholder="your@email.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  icon="mail-outline"
                  error={errors.email}
                />

                <Input
                  label="Password"
                  placeholder="Create a password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  icon="lock-closed-outline"
                  error={errors.password}
                />

                <Input
                  label="Confirm Password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry
                  icon="lock-closed-outline"
                  error={errors.confirmPassword}
                />

                <Button
                  title="Continue"
                  onPress={handleNext}
                  variant="primary"
                  size="lg"
                  fullWidth
                  icon="arrow-forward"
                  iconPosition="right"
                  style={{ marginTop: 8 }}
                />
              </View>
            </Animated.View>
          ) : (
            <Animated.View entering={FadeInUp.duration(400)}>
              <Text style={[styles.title, { color: theme.text }]}>
                How will you use{'\n'}Golden Market? 🛒
              </Text>
              <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                You can change this anytime in settings
              </Text>

              <View style={styles.rolesContainer}>
                {roles.map((item, index) => (
                  <Animated.View
                    key={item.id}
                    entering={FadeInDown.delay(index * 100).duration(400)}
                  >
                    <Card
                      onPress={() => selectRole(item.id)}
                      variant={role === item.id ? 'elevated' : 'outline'}
                      style={[
                        styles.roleCard,
                        role === item.id && {
                          borderWidth: 2,
                          borderColor: theme.tint,
                        },
                      ]}
                    >
                      <View style={styles.roleContent}>
                        <View
                          style={[
                            styles.roleIcon,
                            {
                              backgroundColor:
                                role === item.id
                                  ? theme.tintLight
                                  : theme.backgroundTertiary,
                            },
                          ]}
                        >
                          <Ionicons
                            name={item.icon as any}
                            size={28}
                            color={role === item.id ? theme.tint : theme.icon}
                          />
                        </View>
                        <View style={styles.roleText}>
                          <Text
                            style={[styles.roleTitle, { color: theme.text }]}
                          >
                            {item.title}
                          </Text>
                          <Text
                            style={[
                              styles.roleDescription,
                              { color: theme.textSecondary },
                            ]}
                          >
                            {item.description}
                          </Text>
                        </View>
                        {role === item.id && (
                          <Ionicons
                            name="checkmark-circle"
                            size={24}
                            color={theme.tint}
                          />
                        )}
                      </View>
                    </Card>
                  </Animated.View>
                ))}
              </View>

              <Button
                title={isLoading ? 'Creating Account...' : 'Create Account'}
                onPress={handleSignup}
                variant="primary"
                size="lg"
                fullWidth
                loading={isLoading}
                disabled={isLoading}
                style={{ marginTop: 24 }}
              />
            </Animated.View>
          )}

          <View style={styles.loginRow}>
            <Text style={[styles.loginText, { color: theme.textSecondary }]}>
              Already have an account?
            </Text>
            <Pressable onPress={() => router.push('/(auth)/login')}>
              <Text style={[styles.loginLink, { color: theme.tint }]}>
                Sign In
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingBottom: 24,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  stepDotActive: {
    backgroundColor: '#ffffff',
  },
  stepLine: {
    width: 40,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 4,
  },
  stepLineActive: {
    backgroundColor: '#ffffff',
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
  },
  form: {
    gap: 4,
  },
  rolesContainer: {
    gap: 12,
  },
  roleCard: {
    padding: 16,
  },
  roleContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roleIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleText: {
    flex: 1,
    marginLeft: 16,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  roleDescription: {
    fontSize: 14,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  loginText: {
    fontSize: 14,
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
});