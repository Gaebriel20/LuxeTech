import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const dummyProducts: Record<string, any> = {
  '1': {
    id: 1,
    name: 'Oslo Lounge Chair',
    price: '₱12,500',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=800&fit=crop',
    tag: 'Living Room',
    material: 'Solid Oak & Linen',
    description: 'A beautifully crafted lounge chair combining solid oak wood with premium linen upholstery. Perfect for modern Filipino homes seeking comfort and elegance.',
  },
  '2': {
    id: 2,
    name: 'Nordic Bed Frame',
    price: '₱24,800',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=800&fit=crop',
    tag: 'Bedroom',
    material: 'Solid Walnut Wood',
    description: 'A minimalist bed frame crafted from solid walnut. Clean Scandinavian lines meet Filipino craftsmanship for a bedroom centerpiece that lasts generations.',
  },
  '3': {
    id: 3,
    name: 'Walnut Dining Set',
    price: '₱38,000',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&h=800&fit=crop',
    tag: 'Dining',
    material: 'Solid Walnut & Steel',
    description: 'Seat six in style with this handcrafted walnut dining set. Sturdy steel legs and a rich wood grain surface make every family meal a premium experience.',
  },
  '4': {
    id: 4,
    name: 'Rattan Side Table',
    price: '₱6,200',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&h=800&fit=crop',
    tag: 'Accent',
    material: 'Natural Rattan',
    description: 'Handwoven natural rattan side table. Lightweight yet sturdy, this accent piece adds a warm tropical touch to any room in your home.',
  },
};

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);

  const product = dummyProducts[id as string] || dummyProducts['1'];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#3E1F08" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Product Detail</Text>
          <TouchableOpacity style={styles.headerBtn} onPress={() => setIsFavorite(!isFavorite)}>
            <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={22} color={isFavorite ? '#ef4444' : '#3E1F08'} />
          </TouchableOpacity>
        </View>

        {/* Hero Image */}
        <View style={styles.imageWrapper}>
          <Image source={{ uri: product.image }} style={styles.heroImage} resizeMode="cover" />
          <View style={styles.tagBadge}>
            <Text style={styles.tagText}>{product.tag}</Text>
          </View>
        </View>

        {/* Details Card */}
        <View style={styles.detailsCard}>
          {/* Name & Price */}
          <View style={styles.nameRow}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productPrice}>{product.price}</Text>
          </View>

          {/* Material */}
          <View style={styles.materialRow}>
            <Ionicons name="cube-outline" size={16} color="#C8834A" />
            <Text style={styles.materialText}>{product.material}</Text>
          </View>

          {/* Rating */}
          <View style={styles.ratingRow}>
            {[1,2,3,4,5].map(i => (
              <Ionicons key={i} name={i <= 4 ? 'star' : 'star-half'} size={16} color="#C8834A" />
            ))}
            <Text style={styles.ratingText}>4.8  ·  (120 reviews)</Text>
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>About this piece</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Features */}
          <Text style={styles.sectionTitle}>Features</Text>
          <View style={styles.featuresList}>
            {['Handcrafted by local artisans', 'Durable & long-lasting finish', 'Easy to assemble', 'Eco-friendly materials'].map((f, i) => (
              <View key={i} style={styles.featureItem}>
                <View style={styles.featureDot} />
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.wishlistBtn} onPress={() => setIsFavorite(!isFavorite)}>
          <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={22} color="#3E1F08" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.addToCartBtn} onPress={() => { alert('Added to Cart!'); router.push('/(tabs)/cart'); }}>
          <LinearGradient colors={['#C8834A', '#8B5226']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.addToCartGradient}>
            <Ionicons name="cart-outline" size={20} color="white" />
            <Text style={styles.addToCartText}>Add to Cart — {product.price}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#FBF6F0' },
  headerBtn: { width: 40, height: 40, backgroundColor: '#F5E0C0', borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#3E1F08' },

  imageWrapper: { marginHorizontal: 16, borderRadius: 24, overflow: 'hidden', marginBottom: 16, position: 'relative' },
  heroImage: { width: '100%', height: width - 32, backgroundColor: '#F5E0C0' },
  tagBadge: { position: 'absolute', top: 16, left: 16, backgroundColor: '#3E1F08', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  tagText: { color: 'white', fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8 },

  detailsCard: { backgroundColor: 'white', marginHorizontal: 16, borderRadius: 24, padding: 24, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 16, elevation: 4 },

  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  productName: { fontSize: 22, fontWeight: '800', color: '#3E1F08', flex: 1, marginRight: 12 },
  productPrice: { fontSize: 20, fontWeight: '800', color: '#C8834A' },

  materialRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
  materialText: { fontSize: 14, color: '#8B5226', fontWeight: '500' },

  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 24 },
  ratingText: { fontSize: 13, color: '#6b7280', marginLeft: 6, fontWeight: '500' },

  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#3E1F08', marginBottom: 10 },
  description: { fontSize: 14, color: '#6b7280', lineHeight: 22, marginBottom: 24 },

  featuresList: { gap: 10 },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  featureDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#C8834A' },
  featureText: { fontSize: 14, color: '#4b5563', fontWeight: '500' },

  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, paddingBottom: 24, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: '#F5E0C0', flexDirection: 'row', gap: 12, alignItems: 'center' },
  wishlistBtn: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#F5E0C0', justifyContent: 'center', alignItems: 'center' },
  addToCartBtn: { flex: 1, borderRadius: 26, overflow: 'hidden' },
  addToCartGradient: { height: 52, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  addToCartText: { color: 'white', fontSize: 15, fontWeight: '700' },
});
