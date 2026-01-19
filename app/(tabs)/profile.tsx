import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Gradients, Shadows } from '@/constants/Colors';

const menuSections = [
  {
    title: 'Shopping',
    items: [
      { icon: 'heart-outline', label: 'Wishlist', route: '/(tabs)' },
      { icon: 'time-outline', label: 'Order History', route: '/(tabs)' },
      { icon: 'location-outline', label: 'Addresses', route: '/(tabs)' },
      { icon: 'card-outline', label: 'Payment Methods', route: '/(tabs)' },
    ],
  },
  {
    title: 'Selling',
    items: [
      { icon: 'storefront-outline', label: 'My Shop', route: '/seller/dashboard' },
      { icon: 'add-circle-outline', label: 'List an Item', route: '/(tabs)' },
      { icon: 'bar-chart-outline', label: 'Sales Analytics', route: '/(tabs)' },
    ],
  },
  {
    title: 'Settings',
    items: [
      { icon: 'notifications-outline', label: 'Notifications', route: '/(tabs)' },
      { icon: 'shield-checkmark-outline', label: 'Privacy & Security', route: '/(tabs)' },
      { icon: 'help-circle-outline', label: 'Help & Support', route: '/(tabs)' },
      { icon: 'information-circle-outline', label: 'About', route: '/(tabs)' },
    ],
  },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { user, favorites, orders } = useStore();
  const { logout } = useAuthStore();

  const stats = [
    { label: 'Wishlist', value: favorites.length, icon: 'heart' },
    { label: 'Orders', value: orders.length, icon: 'bag' },
    { label: 'Reviews', value: 12, icon: 'star' },
  ];

  const handleLogout = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    logout();
    router.replace('/');
  };

  const handleMenuPress = (route: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(route as any);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
        {/* Profile Header */}
        <LinearGradient colors={Gradients.goldenHour} style={styles.header}>
          <View style={[styles.headerContent, { paddingTop: insets.top + 16 }]}>
            <Animated.View
              entering={FadeInDown.delay(100).duration(600)}
              style={styles.profileSection}
            >
              <Avatar
                source={user?.avatar}
                name={user?.name}
                size="xl"
                verified={user?.verified}
              />
              <Text style={styles.userName}>{user?.name || 'Guest'}</Text>
              <Text style={styles.userEmail}>{user?.email || 'Not signed in'}</Text>
              
              {user?.verified && (
                <Badge text="Verified Seller" variant="success" />
              )}
            </Animated.View>

            {/* Stats */}
            <Animated.View
              entering={FadeInDown.delay(200).duration(600)}
              style={styles.statsContainer}
            >
              {stats.map((stat, index) => (
                <Animated.View
                  key={stat.label}
                  entering={FadeInRight.delay(300 + index * 100).duration(400)}
                  style={[
                    styles.statItem,
                    { backgroundColor: 'rgba(255,255,255,0.15)' },
                  ]}
                >
                  <Ionicons name={stat.icon as any} size={20} color="#ffffff" />
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </Animated.View>
              ))}
            </Animated.View>
          </View>
        </LinearGradient>

        {/* Menu Sections */}
        <View style={styles.menuContainer}>
          {menuSections.map((section, sectionIndex) => (
            <Animated.View
              key={section.title}
              entering={FadeInDown.delay(400 + sectionIndex * 100).duration(400)}
              style={styles.menuSection}
            >
              <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
                {section.title}
              </Text>
              <Card variant="outline" padding="none">
                {section.items.map((item, itemIndex) => (
                  <Pressable
                    key={item.label}
                    onPress={() => handleMenuPress(item.route)}
                    style={[
                      styles.menuItem,
                      itemIndex < section.items.length - 1 && {
                        borderBottomWidth: 1,
                        borderBottomColor: theme.border,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.menuIconContainer,
                        { backgroundColor: theme.tintLight },
                      ]}
                    >
                      <Ionicons
                        name={item.icon as any}
                        size={20}
                        color={theme.tint}
                      />
                    </View>
                    <Text style={[styles.menuLabel, { color: theme.text }]}>
                      {item.label}
                    </Text>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={theme.textTertiary}
                    />
                  </Pressable>
                ))}
              </Card>
            </Animated.View>
          ))}

          {/* Logout Button */}
          <Animated.View
            entering={FadeInDown.delay(700).duration(400)}
          >
            <Pressable
              onPress={handleLogout}
              style={[
                styles.logoutButton,
                { backgroundColor: theme.error.light + '15' },
              ]}
            >
              <Ionicons
                name="log-out-outline"
                size={22}
                color={theme.error.light}
              />
              <Text style={[styles.logoutText, { color: theme.error.light }]}>
                Log Out
              </Text>
            </Pressable>
          </Animated.View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingBottom: 32,
  },
  headerContent: {
    paddingHorizontal: 20,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  userName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ffffff',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  menuContainer: {
    padding: 20,
    marginTop: -16,
  },
  menuSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
    marginLeft: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 14,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 14,
    marginTop: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});