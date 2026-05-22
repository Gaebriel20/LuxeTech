import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../../lib/supabase';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        // Fetch product
        const { data: prodData } = await supabase.from('products').select('*').eq('id', id).single();
        if (prodData) {
          setProduct(prodData);
          if (prodData.colors && prodData.colors.length > 0) {
            setSelectedColor(prodData.colors[0]);
          }
        }

        // Fetch reviews
        const { data: revData } = await supabase.from('reviews').select('*, profiles(full_name, avatar_url)').eq('product_id', id);
        if (revData) setReviews(revData);

        // Fetch favorite status
        if (user) {
          const { data: favData } = await supabase.from('favorites').select('*').eq('user_id', user.id).eq('product_id', id).single();
          if (favData) setIsFavorite(true);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProductDetails();
  }, [id]);

  const handleAddToCart = async () => {
    setAddingToCart(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { alert('Please sign in to add to cart'); return; }

      const { data: existingItem } = await supabase.from('cart_items')
        .select('*').eq('user_id', user.id).eq('product_id', id)
        .eq('color', selectedColor || 'Default').single();

      if (existingItem) {
        await supabase.from('cart_items').update({ quantity: existingItem.quantity + 1 }).eq('id', existingItem.id);
      } else {
        await supabase.from('cart_items').insert([{
          user_id: user.id, product_id: id, quantity: 1, color: selectedColor || 'Default'
        }]);
      }
      alert('Added to cart!');
    } catch (error: any) {
      alert('Error adding to cart: ' + error.message);
    } finally {
      setAddingToCart(false);
    }
  };

  const toggleFavorite = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { alert('Please sign in to save favorites'); return; }

    try {
      if (isFavorite) {
        await supabase.from('favorites').delete().eq('user_id', user.id).eq('product_id', id);
        setIsFavorite(false);
      } else {
        await supabase.from('favorites').insert([{ user_id: user.id, product_id: id }]);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}><ActivityIndicator size="large" color="#3E1F08" /></SafeAreaView>;
  if (!product) return <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}><Text>Product not found.</Text></SafeAreaView>;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Actions */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <TouchableOpacity onPress={toggleFavorite} style={styles.headerButton}>
          <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={24} color={isFavorite ? "#DC3545" : "#1A1A1A"} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          {product.image_url ? (
            <Image source={{ uri: product.image_url }} style={styles.image} resizeMode="cover" />
          ) : (
            <View style={[styles.image, { backgroundColor: '#F5E0C0' }]} />
          )}
        </View>

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.category}>{product.category}</Text>
              <Text style={styles.title}>{product.name}</Text>
            </View>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={16} color="#C8834A" />
              <Text style={styles.ratingText}>4.8</Text>
            </View>
          </View>

          <Text style={styles.price}>₱{Number(product.price).toFixed(2)}</Text>

          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Select Color</Text>
              <View style={styles.colorOptions}>
                {product.colors.map((color: string) => (
                  <TouchableOpacity
                    key={color}
                    onPress={() => setSelectedColor(color)}
                    style={[styles.colorPill, selectedColor === color && styles.colorPillSelected]}
                  >
                    <Text style={[styles.colorPillText, selectedColor === color && styles.colorPillTextSelected]}>{color}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{product.description || 'No description available for this product.'}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Features</Text>
            <View style={styles.featuresList}>
              {['Handcrafted by local artisans', 'Durable & long-lasting finish', 'Easy to assemble', 'Eco-friendly materials'].map((f, i) => (
                <View key={i} style={styles.featureItem}>
                  <View style={styles.featureDot} />
                  <Text style={styles.featureText}>{f}</Text>
                </View>
              ))}
            </View>
            
            <TouchableOpacity 
              style={styles.arButton}
              onPress={() => router.push(`/ar-viewer?imageUrl=${encodeURIComponent(product.image_url || '')}`)}
            >
              <Ionicons name="cube-outline" size={20} color="#3E1F08" />
              <Text style={styles.arButtonText}>View in your room (AR)</Text>
            </TouchableOpacity>
          </View>

          {/* Reviews Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reviews ({reviews.length})</Text>
            {reviews.length === 0 ? (
              <Text style={styles.description}>No reviews yet.</Text>
            ) : (
              reviews.map((r, i) => (
                <View key={i} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <Image 
                      source={{ uri: r.profiles?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(r.profiles?.full_name || 'U')}` }} 
                      style={styles.reviewAvatar} 
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.reviewName}>{r.profiles?.full_name || 'Anonymous'}</Text>
                      <View style={{ flexDirection: 'row' }}>
                        {[...Array(5)].map((_, idx) => (
                          <Ionicons key={idx} name="star" size={14} color={idx < r.rating ? "#C8834A" : "#E5E7EB"} />
                        ))}
                      </View>
                    </View>
                  </View>
                  <Text style={styles.reviewText}>{r.comment}</Text>
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart} disabled={addingToCart}>
          {addingToCart ? <ActivityIndicator color="#3E1F08" /> : <Ionicons name="cart-outline" size={24} color="#3E1F08" />}
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyBtn} onPress={() => {
          handleAddToCart();
          setTimeout(() => router.push('/(tabs)/cart'), 500);
        }}>
          <Text style={styles.buyBtnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { position: 'absolute', top: 50, left: 24, right: 24, zIndex: 10, flexDirection: 'row', justifyContent: 'space-between' },
  headerButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.9)', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 5 },
  imageContainer: { width, height: width * 1.1, backgroundColor: '#F9FAFB' },
  image: { width: '100%', height: '100%' },
  infoContainer: { padding: 24, backgroundColor: '#FFF', borderTopLeftRadius: 32, borderTopRightRadius: 32, marginTop: -32, minHeight: 400 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  category: { fontSize: 14, color: '#C8834A', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  title: { fontSize: 24, fontWeight: '700', color: '#1A1A1A', lineHeight: 32 },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FBF6F0', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, gap: 4 },
  ratingText: { fontSize: 14, fontWeight: '600', color: '#3E1F08' },
  price: { fontSize: 28, fontWeight: '700', color: '#3E1F08', marginBottom: 24 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A', marginBottom: 12 },
  colorOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  colorPill: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#E5E7EB' },
  colorPillSelected: { backgroundColor: '#3E1F08', borderColor: '#3E1F08' },
  colorPillText: { fontSize: 14, fontWeight: '500', color: '#4B5563' },
  colorPillTextSelected: { color: '#FFF' },
  description: { fontSize: 15, color: '#4B5563', lineHeight: 24 },
  featuresList: { gap: 12 },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  featureDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#C8834A' },
  featureText: { fontSize: 15, color: '#4B5563' },
  arButton: { marginTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 12, borderRadius: 12, backgroundColor: '#F5E0C0' },
  arButtonText: { fontSize: 15, fontWeight: '600', color: '#3E1F08' },
  reviewCard: { backgroundColor: '#F9FAFB', padding: 16, borderRadius: 16, marginBottom: 12 },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  reviewAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  reviewName: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  reviewText: { fontSize: 14, color: '#4B5563', lineHeight: 20 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFF', flexDirection: 'row', padding: 24, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#F3F4F6', gap: 16 },
  cartBtn: { width: 60, height: 60, borderRadius: 16, backgroundColor: '#F5E0C0', justifyContent: 'center', alignItems: 'center' },
  buyBtn: { flex: 1, height: 60, borderRadius: 16, backgroundColor: '#3E1F08', justifyContent: 'center', alignItems: 'center', shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
  buyBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
