import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  RefreshControl,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { SearchBar } from '@/components/shared/SearchBar';
import { CategoryPill } from '@/components/shared/CategoryPill';
import { ProductCard, } from '@/components/shared/ProductCard';
import { ProductCardSkeleton } from '@/components/ui/Skeleton';
import { Avatar } from '@/components/ui/Avatar';
import { Gradients, Shadows } from '@/constants/Colors';

const categories = [
  { id: 'all', name: 'All', icon: 'grid' as const },
  { id: 'electronics', name: 'Electronics', icon: 'laptop' as const },
  { id: 'fashion', name: 'Fashion', icon: 'shirt' as const },
  { id: 'sports', name: 'Sports', icon: 'basketball' as const },
  { id: 'home', name: 'Home', icon: 'home' as const },
  { id: 'books', name: 'Books', icon: 'book' as const },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const {
    products,
    featuredProducts,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    user,
    isLoading,
  } = useStore();
  
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProducts = useMemo(() => {
    let filtered = products;
    
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  }, [products, selectedCategory, searchQuery]);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  };

  const handleProductPress = (productId: string) => {
    router.push(`/product/${productId}`);
  };

  const renderHeader = () => (
    <>
      {/* Hero Header */}
      <LinearGradient colors={Gradients.goldenHour} style={styles.header}>
        <View style={[styles.headerContent, { paddingTop: insets.top + 8 }]}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Good morning ☀️</Text>
              <Text style={styles.userName}>{user?.name || 'Guest'}</Text>
            </View>
            <View style={styles.headerActions}>
              <Pressable style={styles.headerButton}>
                <Ionicons name="notifications-outline" size={24} color="#ffffff" />
              </Pressable>
              <Avatar
                source={user?.avatar}
                name={user?.name}
                size="md"
                verified={user?.verified}
              />
            </View>
          </View>
          
          <View style={styles.searchContainer}>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search for anything..."
              onFilterPress={() => {}}
            />
          </View>
        </View>
      </LinearGradient>

      {/* Categories */}
      <Animated.View 
        entering={FadeInDown.delay(200).duration(400)}
        style={styles.categoriesSection}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {categories.map((category) => (
            <CategoryPill
              key={category.id}
              name={category.name}
              icon={category.icon}
              isSelected={
                selectedCategory === category.id ||
                (!selectedCategory && category.id === 'all')
              }
              onPress={() =>
                setSelectedCategory(category.id === 'all' ? null : category.id)
              }
            />
          ))}
        </ScrollView>
      </Animated.View>

      {/* Featured Section */}
      {!searchQuery && (
        <Animated.View 
          entering={FadeInDown.delay(300).duration(400)}
          style={styles.featuredSection}
        >
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              ✨ Featured Deals
            </Text>
            <Pressable>
              <Text style={[styles.seeAll, { color: theme.tint }]}>See All</Text>
            </Pressable>
          </View>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredScroll}
          >
            {featuredProducts.map((product, index) => (
              <Animated.View
                key={product.id}
                entering={FadeInRight.delay(index * 100).duration(400)}
              >
                <Pressable
                  onPress={() => handleProductPress(product.id)}
                  style={[
                    styles.featuredCard,
                    { backgroundColor: theme.card },
                    Shadows.lg,
                  ]}
                >
                  <Image
                    source={{ uri: product.images[0] }}
                    style={styles.featuredImage}
                    contentFit="cover"
                  />
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                    style={styles.featuredOverlay}
                  >
                    <View style={styles.featuredInfo}>
                      <Text style={styles.featuredTitle} numberOfLines={1}>
                        {product.title}
                      </Text>
                      <Text style={styles.featuredPrice}>${product.price}</Text>
                    </View>
                  </LinearGradient>
                </Pressable>
              </Animated.View>
            ))}
          </ScrollView>
        </Animated.View>
      )}

      {/* Products Header */}
      <View style={styles.productsHeader}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          {searchQuery ? `Results for "${searchQuery}"` : 'All Products'}
        </Text>
        <View style={styles.viewToggle}>
          <Pressable
            onPress={() => setViewMode('grid')}
            style={[
              styles.viewButton,
              viewMode === 'grid' && { backgroundColor: theme.tintLight },
            ]}
          >
            <Ionicons
              name="grid"
              size={18}
              color={viewMode === 'grid' ? theme.tint : theme.icon}
            />
          </Pressable>
          <Pressable
            onPress={() => setViewMode('list')}
            style={[
              styles.viewButton,
              viewMode === 'list' && { backgroundColor: theme.tintLight },
            ]}
          >
            <Ionicons
              name="list"
              size={18}
              color={viewMode === 'list' ? theme.tint : theme.icon}
            />
          </Pressable>
        </View>
      </View>
    </>
  );

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        {renderHeader()}
        <View style={styles.skeletonContainer}>
          <ProductCardSkeleton />
          <ProductCardSkeleton />
          <ProductCardSkeleton />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={viewMode}
        ListHeaderComponent={renderHeader}
        renderItem={({ item, index }) => (
          <View style={viewMode === 'grid' ? styles.gridItem : styles.listItem}>
            <ProductCard
              product={item}
              onPress={() => handleProductPress(item.id)}
              index={index}
              variant={viewMode}
            />
          </View>
        )}
        contentContainerStyle={[
          styles.productsList,
          { paddingBottom: insets.bottom + 100 },
        ]}
        columnWrapperStyle={viewMode === 'grid' ? styles.gridRow : undefined}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.tint}
          />
        }
      />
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
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ffffff',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    marginBottom: 4,
  },
  categoriesSection: {
    paddingVertical: 16,
  },
  categoriesScroll: {
    paddingHorizontal: 20,
  },
  featuredSection: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  featuredScroll: {
    paddingHorizontal: 20,
  },
  featuredCard: {
    width: 260,
    height: 160,
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: 16,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    justifyContent: 'flex-end',
    padding: 16,
  },
  featuredInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  featuredTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginRight: 8,
  },
  featuredPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fbbf24',
  },
  productsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  viewToggle: {
    flexDirection: 'row',
    gap: 8,
  },
  viewButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productsList: {
    paddingHorizontal: 20,
  },
  gridRow: {
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
  },
  listItem: {
    width: '100%',
  },
  skeletonContainer: {
    padding: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});