import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function HomeTab() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState(0);

  const products = [
    { id: 1, name: 'Oslo Lounge Chair', price: '₱12,500', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop', tag: 'Living Room' },
    { id: 2, name: 'Nordic Bed Frame', price: '₱24,800', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop', tag: 'Bedroom' },
    { id: 3, name: 'Walnut Dining Set', price: '₱38,000', image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=400&fit=crop', tag: 'Dining' },
    { id: 4, name: 'Rattan Side Table', price: '₱6,200', image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400&h=400&fit=crop', tag: 'Accent' },
  ];

  const categories = ['All', 'Living Room', 'Bedroom', 'Dining', 'Outdoor'];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.greeting}>Good Morning,</Text>
          <Text style={styles.brandName}>Balai Basics</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton} onPress={() => router.push('/(tabs)/profile')}>
          <Ionicons name="notifications-outline" size={24} color="#3E1F08" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#9ca3af" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for furniture..."
            placeholderTextColor="#9ca3af"
          />
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer} contentContainerStyle={{ paddingHorizontal: 24 }}>
          {categories.map((cat, i) => (
            <TouchableOpacity key={cat} style={[styles.categoryBadge, i === activeCategory && styles.categoryBadgeActive]} onPress={() => setActiveCategory(i)}>
              <Text style={[styles.categoryText, i === activeCategory && styles.categoryTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Banner */}
        <View style={styles.bannerContainer}>
          <View style={styles.bannerTextContainer}>
            <Text style={styles.bannerLabel}>NEW COLLECTION</Text>
            <Text style={styles.bannerSubtitle}>Handcrafted{'\n'}Wood Furniture</Text>
            <TouchableOpacity style={styles.shopNowButton} onPress={() => router.push('/product/1')}>
              <Text style={styles.shopNowText}>Shop Now</Text>
              <Ionicons name="arrow-forward" size={16} color="#3E1F08" />
            </TouchableOpacity>
          </View>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop' }}
            style={styles.bannerImage}
          />
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>New Arrivals</Text>
          <TouchableOpacity><Text style={styles.seeAllText}>See All</Text></TouchableOpacity>
        </View>

        {/* Products Grid */}
        <View style={styles.productsGrid}>
          {products.map((item) => (
            <TouchableOpacity key={item.id} style={styles.productCard} onPress={() => router.push(`/product/${item.id}`)}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: item.image }} style={styles.productImage} />
                <TouchableOpacity style={styles.favoriteButton}>
                  <Ionicons name="heart-outline" size={18} color="#3E1F08" />
                </TouchableOpacity>
              </View>
              <Text style={styles.productTag}>{item.tag}</Text>
              <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.productPrice}>{item.price}</Text>
                <TouchableOpacity style={styles.addToCartButton} onPress={() => router.push('/(tabs)/cart')}>
                  <Ionicons name="add" size={18} color="white" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8, backgroundColor: '#FBF6F0' },
  headerTitleContainer: { flex: 1 },
  greeting: { fontSize: 14, color: '#8B5226', marginBottom: 2, fontWeight: '500' },
  brandName: { fontSize: 26, fontWeight: '800', color: '#3E1F08', letterSpacing: -0.5 },
  notificationButton: { width: 44, height: 44, backgroundColor: '#F5E0C0', borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  notificationDot: { position: 'absolute', top: 10, right: 12, width: 8, height: 8, backgroundColor: '#ef4444', borderRadius: 4, borderWidth: 2, borderColor: '#F5E0C0' },
  scrollContent: { paddingBottom: 48 },

  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, paddingLeft: 16, paddingRight: 6, height: 56, marginHorizontal: 24, marginTop: 16, marginBottom: 20, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  searchIcon: { marginRight: 12 },
  searchInput: { flex: 1, height: '100%', fontSize: 16, color: '#1A1A1A' },
  filterButton: { width: 44, height: 44, backgroundColor: '#3E1F08', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },

  categoriesContainer: { marginBottom: 24 },
  categoryBadge: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 24, backgroundColor: '#fff', marginRight: 12, borderWidth: 1, borderColor: '#E5E0D8' },
  categoryBadgeActive: { backgroundColor: '#3E1F08', borderColor: '#3E1F08' },
  categoryText: { fontSize: 14, fontWeight: '600', color: '#8B5226' },
  categoryTextActive: { color: '#FFFFFF' },

  bannerContainer: { backgroundColor: '#3E1F08', borderRadius: 24, padding: 24, flexDirection: 'row', alignItems: 'center', marginHorizontal: 24, marginBottom: 32, overflow: 'hidden', height: 180 },
  bannerTextContainer: { flex: 1, zIndex: 1 },
  bannerLabel: { color: '#C8834A', fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 },
  bannerSubtitle: { color: 'white', fontSize: 22, fontWeight: '800', marginBottom: 16, lineHeight: 28 },
  shopNowButton: { backgroundColor: 'white', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8 },
  shopNowText: { color: '#3E1F08', fontWeight: '700', fontSize: 14 },
  bannerImage: { width: 155, height: 155, position: 'absolute', right: -15, bottom: -15, borderRadius: 80 },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#3E1F08' },
  seeAllText: { color: '#8B5226', fontWeight: '600', fontSize: 14 },

  productsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 24, gap: 16 },
  productCard: { width: '47%', marginBottom: 8 },
  imageContainer: { backgroundColor: '#F5E0C0', borderRadius: 20, padding: 12, marginBottom: 10, aspectRatio: 0.9 },
  productImage: { width: '100%', height: '100%', resizeMode: 'cover', borderRadius: 12 },
  favoriteButton: { position: 'absolute', top: 10, right: 10, width: 32, height: 32, backgroundColor: 'white', borderRadius: 16, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 },
  productTag: { fontSize: 11, fontWeight: '600', color: '#C8834A', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  productName: { fontSize: 15, fontWeight: '700', color: '#3E1F08', marginBottom: 6 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productPrice: { fontSize: 15, fontWeight: '800', color: '#3E1F08' },
  addToCartButton: { backgroundColor: '#3E1F08', width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
});
