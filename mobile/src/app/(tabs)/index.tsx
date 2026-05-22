import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function Home() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [addingToCart, setAddingToCart] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const sliderRef = useRef<ScrollView>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    if (featuredProducts.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => {
        let nextIndex = prevIndex + 1;
        if (nextIndex >= featuredProducts.length) nextIndex = 0;
        sliderRef.current?.scrollTo({ x: nextIndex * 316, animated: true });
        return nextIndex;
      });
    }, 3500); // Smooth auto-slide every 3.5s
    return () => clearInterval(interval);
  }, [featuredProducts.length]);

  const handleScrollEnd = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(offsetX / 316);
    setCurrentSlideIndex(newIndex);
  };

  const categories = [
    { name: 'All', icon: 'grid-outline' },
    { name: 'Living Room', icon: 'sofa-outline' },
    { name: 'Bedroom', icon: 'bed-outline' },
    { name: 'Dining', icon: 'restaurant-outline' },
    { name: 'Outdoor', icon: 'leaf-outline' },
    { name: 'Office', icon: 'briefcase-outline' },
    { name: 'Storage', icon: 'archive-outline' },
  ];

  const fetchProducts = async () => {
    try {
      const { data: user } = await supabase.auth.getUser();
      const { data, error } = await supabase.from('products').select('*').eq('is_visible', true).order('created_at', { ascending: false });
      if (error) throw error;
      setProducts(data || []);

      const featured = data?.filter(p => p.is_featured) || [];
      setFeaturedProducts(featured);

      if (user?.user) {
        const { data: favs } = await supabase.from('favorites').select('product_id').eq('user_id', user.user.id);
        if (favs) {
          setFavorites(new Set(favs.map(f => f.product_id)));
        }
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    const interval = setInterval(fetchProducts, 3000); // polling fallback
    return () => clearInterval(interval);
  }, []);

  const toggleFavorite = async (productId: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert('Please sign in to save favorites');
      return;
    }

    const isFav = favorites.has(productId);
    const newFavs = new Set(favorites);

    if (isFav) {
      newFavs.delete(productId);
      await supabase.from('favorites').delete().eq('user_id', user.id).eq('product_id', productId);
    } else {
      newFavs.add(productId);
      await supabase.from('favorites').insert([{ user_id: user.id, product_id: productId }]);
    }
    setFavorites(newFavs);
  };

  const quickAddToCart = async (product: any) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { alert('Please sign in to add to cart'); return; }
    
    setAddingToCart(product.id);
    const defaultColor = product.colors?.[0] || 'Default';
    const { data: existing } = await supabase.from('cart_items')
      .select('*')
      .eq('user_id', user.id)
      .eq('product_id', product.id)
      .eq('color', defaultColor)
      .maybeSingle();
      
    if (existing) {
      await supabase.from('cart_items').update({ quantity: existing.quantity + 1 }).eq('id', existing.id);
    } else {
      await supabase.from('cart_items').insert([{ user_id: user.id, product_id: product.id, quantity: 1, color: defaultColor }]);
    }
    setAddingToCart(null);
  };

  const filteredProducts = products.filter(p => {
    const matchCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.title}>Discover Best Furniture</Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            placeholder="Search for furniture..."
            style={styles.searchInput}
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll} contentContainerStyle={styles.categoriesContainer}>
          {categories.map((cat) => (
            <TouchableOpacity 
              key={cat.name}
              style={[styles.categoryItem, activeCategory === cat.name && styles.categoryItemActive]}
              onClick={() => setActiveCategory(cat.name)}
              onPress={() => setActiveCategory(cat.name)}
            >
              <Text style={[styles.categoryText, activeCategory === cat.name && styles.categoryTextActive]}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Banner Slideshow */}
        {featuredProducts.length > 0 && (
          <ScrollView 
            ref={sliderRef}
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={{ marginBottom: 32 }}
            contentContainerStyle={{ paddingHorizontal: 24, gap: 16 }}
            snapToInterval={316} // width(300) + gap(16)
            decelerationRate="fast"
            onMomentumScrollEnd={handleScrollEnd}
          >
            {featuredProducts.map((featuredProduct, index) => (
              <TouchableOpacity 
                key={featuredProduct.id} 
                style={[styles.bannerContainer, { marginHorizontal: 0, width: 300, backgroundColor: index % 2 === 0 ? '#C8834A' : '#3E1F08' }]} 
                onPress={() => router.push(`/product/${featuredProduct.id}`)}
              >
                <View style={styles.bannerContent}>
                  <Text style={styles.bannerSubtitle}>Featured</Text>
                  <Text style={styles.bannerTitle} numberOfLines={2}>{featuredProduct.name}</Text>
                  <TouchableOpacity style={styles.bannerButton} onPress={() => router.push(`/product/${featuredProduct.id}`)}>
                    <Text style={[styles.bannerButtonText, { color: index % 2 === 0 ? '#C8834A' : '#3E1F08' }]}>Shop Now</Text>
                  </TouchableOpacity>
                </View>
                {featuredProduct.image_url ? (
                   <Image source={{ uri: featuredProduct.image_url }} style={styles.bannerImage} />
                ) : (
                   <View style={[styles.bannerImage, { backgroundColor: '#F5E0C0' }]} />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Popular Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Products</Text>
          <TouchableOpacity onPress={() => { setSearchQuery(''); setActiveCategory('All'); }}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {/* Products Grid */}
        <View style={styles.productsGrid}>
          {loading ? (
            <ActivityIndicator size="large" color="#3E1F08" style={{ marginTop: 40 }} />
          ) : filteredProducts.length === 0 ? (
            <Text style={{ textAlign: 'center', color: '#6B7280', marginTop: 40 }}>No products found.</Text>
          ) : (
            filteredProducts.map((product) => (
              <TouchableOpacity 
                key={product.id} 
                style={styles.productCard}
                onPress={() => router.push(`/product/${product.id}`)}
              >
                <View style={styles.imageContainer}>
                  {product.image_url ? (
                    <Image source={{ uri: product.image_url }} style={styles.productImage} />
                  ) : (
                    <View style={[styles.productImage, { backgroundColor: '#F5E0C0' }]} />
                  )}
                  <TouchableOpacity style={styles.favoriteButton} onPress={() => toggleFavorite(product.id)}>
                    <Ionicons name={favorites.has(product.id) ? "heart" : "heart-outline"} size={20} color={favorites.has(product.id) ? "#DC3545" : "#1A1A1A"} />
                  </TouchableOpacity>
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
                  <Text style={styles.productCategory}>{product.category}</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.productPrice}>₱{Number(product.price).toFixed(2)}</Text>
                    <TouchableOpacity 
                      style={styles.addButton}
                      onPress={() => quickAddToCart(product)}
                      disabled={addingToCart === product.id}
                    >
                      {addingToCart === product.id ? (
                        <ActivityIndicator size="small" color="#fff" />
                      ) : (
                        <Ionicons name="add" size={20} color="#FFF" />
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 20, paddingBottom: 16 },
  greeting: { fontSize: 14, color: '#6B7280', marginBottom: 4 },
  title: { fontSize: 24, fontWeight: '700', color: '#1A1A1A' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', marginHorizontal: 24, borderRadius: 16, paddingHorizontal: 16, height: 56, marginBottom: 24, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 2 },
  searchIcon: { marginRight: 12 },
  searchInput: { flex: 1, fontSize: 16, color: '#1A1A1A' },
  categoriesScroll: { marginBottom: 24, paddingLeft: 24 },
  categoriesContainer: { paddingRight: 48 },
  categoryItem: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, backgroundColor: '#FFF', marginRight: 12, borderWidth: 1, borderColor: '#E5E7EB' },
  categoryItemActive: { backgroundColor: '#3E1F08', borderColor: '#3E1F08' },
  categoryText: { fontSize: 14, fontWeight: '500', color: '#6B7280' },
  categoryTextActive: { color: '#FFF' },
  bannerContainer: { borderRadius: 24, padding: 24, flexDirection: 'row', alignItems: 'center', overflow: 'hidden' },
  bannerContent: { flex: 1, zIndex: 1 },
  bannerSubtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '600', textTransform: 'uppercase', marginBottom: 8, letterSpacing: 1 },
  bannerTitle: { color: '#FFF', fontSize: 24, fontWeight: '700', marginBottom: 16, lineHeight: 32 },
  bannerButton: { backgroundColor: '#FFF', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, alignSelf: 'flex-start' },
  bannerButtonText: { color: '#C8834A', fontSize: 14, fontWeight: '700' },
  bannerImage: { width: 140, height: 140, position: 'absolute', right: -10, bottom: -10, borderRadius: 70 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  seeAllText: { fontSize: 14, fontWeight: '600', color: '#C8834A' },
  productsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, justifyContent: 'space-between' },
  productCard: { width: '47%', backgroundColor: '#FFF', borderRadius: 20, padding: 12, marginBottom: 16, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.03, shadowRadius: 10, elevation: 2 },
  imageContainer: { width: '100%', height: 140, borderRadius: 16, backgroundColor: '#F9FAFB', marginBottom: 12, position: 'relative' },
  productImage: { width: '100%', height: '100%', borderRadius: 16 },
  favoriteButton: { position: 'absolute', top: 8, right: 8, width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  productInfo: { flex: 1 },
  productName: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  productCategory: { fontSize: 12, color: '#9CA3AF', marginBottom: 8 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productPrice: { fontSize: 16, fontWeight: '700', color: '#3E1F08' },
  addButton: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#3E1F08', justifyContent: 'center', alignItems: 'center' },
});
