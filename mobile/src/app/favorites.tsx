import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '../lib/supabase';

export default function FavoritesScreen() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('favorites')
        .select(`
          product_id,
          products ( id, name, price, image_url, category )
        `)
        .eq('user_id', user.id);

      if (error) throw error;
      setFavorites(data || []);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const removeFavorite = async (productId: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    
    setFavorites(favorites.filter(f => f.product_id !== productId));
    await supabase.from('favorites').delete().eq('user_id', user.id).eq('product_id', productId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Favorites</Text>
        <View style={{ width: 40 }} />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#3E1F08" style={{ marginTop: 40 }} />
      ) : favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-outline" size={64} color="#D1D5DB" />
          <Text style={styles.emptyText}>You haven't saved any favorites yet.</Text>
          <TouchableOpacity style={styles.shopBtn} onPress={() => router.push('/(tabs)')}>
            <Text style={styles.shopBtnText}>Browse Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.list}>
          {favorites.map((fav) => {
            const p = fav.products;
            if (!p) return null;
            return (
              <TouchableOpacity key={p.id} style={styles.card} onPress={() => router.push(`/product/${p.id}`)}>
                <View style={styles.imageContainer}>
                  {p.image_url ? (
                    <Image source={{ uri: p.image_url }} style={styles.image} />
                  ) : (
                    <View style={[styles.image, { backgroundColor: '#F5E0C0' }]} />
                  )}
                  <TouchableOpacity style={styles.heartBtn} onPress={() => removeFavorite(p.id)}>
                    <Ionicons name="heart" size={20} color="#DC3545" />
                  </TouchableOpacity>
                </View>
                <View style={styles.info}>
                  <Text style={styles.name} numberOfLines={1}>{p.name}</Text>
                  <Text style={styles.category}>{p.category}</Text>
                  <Text style={styles.price}>₱{Number(p.price).toFixed(2)}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 16, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F9FAFB', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A1A' },
  list: { padding: 24, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 100 },
  emptyText: { fontSize: 16, color: '#6B7280', marginTop: 16, marginBottom: 24 },
  shopBtn: { backgroundColor: '#3E1F08', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  shopBtnText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  card: { width: '47%', backgroundColor: '#FFF', borderRadius: 20, padding: 12, marginBottom: 16, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.03, shadowRadius: 10, elevation: 2 },
  imageContainer: { width: '100%', height: 140, borderRadius: 16, backgroundColor: '#F9FAFB', marginBottom: 12, position: 'relative' },
  image: { width: '100%', height: '100%', borderRadius: 16 },
  heartBtn: { position: 'absolute', top: 8, right: 8, width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  category: { fontSize: 12, color: '#9CA3AF', marginBottom: 8 },
  price: { fontSize: 16, fontWeight: '700', color: '#3E1F08' },
});
