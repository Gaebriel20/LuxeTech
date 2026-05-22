import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { supabase } from '../lib/supabase';

export default function AllProductsScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState<string | null>(null);

  useFocusEffect(
    React.useCallback(() => {
      fetchProducts();
      const interval = setInterval(fetchProducts, 3000);
      return () => clearInterval(interval);
    }, [])
  );

  useEffect(() => {
    const subscription = supabase
      .channel('all_products_channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, fetchProducts)
      .subscribe();
    return () => { supabase.removeChannel(subscription); };
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase.from('products').select('*').eq('is_visible', true).order('created_at', { ascending: false });
      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (product: any) => {
    try {
      setAddingToCart(product.id);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        Alert.alert('Sign In Required', 'Please sign in to add to cart');
        return;
      }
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
    } catch (error) {
      Alert.alert('Error', 'Failed to add to cart');
    } finally {
      setAddingToCart(null);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#3E1F08" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All Products</Text>
        <View style={{ width: 44 }} />
      </View>
      {loading ? (
        <View style={styles.centerContainer}><ActivityIndicator size="large" color="#3E1F08" /></View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.productsGrid}>
            {products.map((item) => (
              <TouchableOpacity key={item.id} style={styles.productCard} onPress={() => router.push(`/product/${item.id}`)}>
                <View style={styles.imageContainer}>
                  <Image source={{ uri: item.image_url || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop' }} style={styles.productImage} />
                </View>
                <Text style={styles.productTag}>{item.category}</Text>
                <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.productPrice}>₱{item.price?.toLocaleString() || '0'}</Text>
                  <TouchableOpacity style={[styles.addToCartButton, addingToCart === item.id && { opacity: 0.5 }]} onPress={() => handleAddToCart(item)} disabled={addingToCart === item.id}>
                    <Ionicons name="add" size={18} color="white" />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16 },
  backBtn: { width: 44, height: 44, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#3E1F08' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContent: { paddingBottom: 48, paddingTop: 16 },
  productsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 24, gap: 16 },
  productCard: { width: '47%', marginBottom: 16 },
  imageContainer: { backgroundColor: '#F5E0C0', borderRadius: 20, padding: 12, marginBottom: 10, aspectRatio: 0.9 },
  productImage: { width: '100%', height: '100%', resizeMode: 'cover', borderRadius: 12 },
  productTag: { fontSize: 10, fontWeight: '700', color: '#C8834A', textTransform: 'uppercase', marginBottom: 4 },
  productName: { fontSize: 16, fontWeight: '700', color: '#3E1F08', marginBottom: 6 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productPrice: { fontSize: 16, fontWeight: '800', color: '#8B5226' },
  addToCartButton: { width: 32, height: 32, backgroundColor: '#3E1F08', borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
});
