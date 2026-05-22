import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { supabase } from '../../lib/supabase';
import { useFocusEffect } from '@react-navigation/native';

export default function CartScreen() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());

  const fetchCart = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('cart_items')
        .select(`
          id, quantity, color,
          product_id,
          products ( id, name, price, image_url, category )
        `)
        .eq('user_id', user.id);

      if (error) throw error;
      setCartItems(data || []);
      
      // Clean up selectedItems: only keep IDs that still exist in the cart
      setSelectedItems(prev => {
        const newSet = new Set<string>();
        const validIds = new Set((data || []).map(i => i.id));
        prev.forEach(id => {
          if (validIds.has(id)) newSet.add(id);
        });
        return newSet;
      });
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchCart();
    }, [])
  );

  const updateQuantity = async (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
    await supabase.from('cart_items').update({ quantity: newQuantity }).eq('id', id);
  };

  const removeItem = async (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
    const newSelected = new Set(selectedItems);
    newSelected.delete(id);
    setSelectedItems(newSelected);
    await supabase.from('cart_items').delete().eq('id', id);
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(id)) newSelected.delete(id);
    else newSelected.add(id);
    setSelectedItems(newSelected);
  };

  const getTotal = () => {
    return cartItems
      .filter(item => selectedItems.has(item.id))
      .reduce((sum, item) => sum + (Number(item.products?.price || 0) * item.quantity), 0);
  };

  const proceedToCheckout = () => {
    if (selectedItems.size === 0) {
      alert('Please select items to checkout');
      return;
    }
    const selectedIds = Array.from(selectedItems).join(',');
    router.push(`/checkout?items=${selectedIds}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
      </View>

      <ScrollView style={styles.cartList} showsVerticalScrollIndicator={false}>
        {loading ? (
          <ActivityIndicator size="large" color="#3E1F08" style={{ marginTop: 40 }} />
        ) : cartItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={64} color="#D1D5DB" />
            <Text style={styles.emptyText}>Your cart is empty</Text>
            <TouchableOpacity style={styles.shopButton} onPress={() => router.push('/(tabs)')}>
              <Text style={styles.shopButtonText}>Start Shopping</Text>
            </TouchableOpacity>
          </View>
        ) : (
          cartItems.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <TouchableOpacity style={styles.checkbox} onPress={() => toggleSelect(item.id)}>
                <Ionicons name={selectedItems.has(item.id) ? "checkbox" : "square-outline"} size={24} color="#3E1F08" />
              </TouchableOpacity>
              
              <View style={styles.imageContainer}>
                {item.products?.image_url ? (
                  <Image source={{ uri: item.products.image_url }} style={styles.itemImage} />
                ) : (
                  <View style={[styles.itemImage, { backgroundColor: '#F5E0C0' }]} />
                )}
              </View>
              
              <View style={styles.itemDetails}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemName} numberOfLines={1}>{item.products?.name}</Text>
                  <TouchableOpacity onPress={() => removeItem(item.id)}>
                    <Ionicons name="trash-outline" size={20} color="#DC3545" />
                  </TouchableOpacity>
                </View>
                
                <Text style={styles.itemCategory}>{item.products?.category} • {item.color || 'Default'}</Text>
                
                <View style={styles.priceRow}>
                  <Text style={styles.itemPrice}>₱{Number(item.products?.price || 0).toFixed(2)}</Text>
                  <View style={styles.quantityControl}>
                    <TouchableOpacity 
                      style={styles.quantityBtn}
                      onPress={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Ionicons name="remove" size={16} color="#1A1A1A" />
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{item.quantity}</Text>
                    <TouchableOpacity 
                      style={styles.quantityBtn}
                      onPress={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Ionicons name="add" size={16} color="#1A1A1A" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {cartItems.length > 0 && (
        <View style={styles.checkoutSection}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total ({selectedItems.size} items)</Text>
            <Text style={styles.totalAmount}>₱{getTotal().toFixed(2)}</Text>
          </View>
          <TouchableOpacity 
            style={[styles.checkoutButton, selectedItems.size === 0 && styles.checkoutButtonDisabled]} 
            onPress={proceedToCheckout}
            disabled={selectedItems.size === 0}
          >
            <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6', backgroundColor: '#FFF' },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A1A', textAlign: 'center' },
  cartList: { flex: 1, padding: 24 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 100 },
  emptyText: { fontSize: 16, color: '#6B7280', marginTop: 16, marginBottom: 24 },
  shopButton: { backgroundColor: '#3E1F08', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  shopButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  cartItem: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 20, padding: 16, marginBottom: 16, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 2, alignItems: 'center' },
  checkbox: { marginRight: 12 },
  imageContainer: { width: 80, height: 80, borderRadius: 12, backgroundColor: '#F9FAFB', marginRight: 16 },
  itemImage: { width: '100%', height: '100%', borderRadius: 12 },
  itemDetails: { flex: 1 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  itemName: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', flex: 1, marginRight: 8 },
  itemCategory: { fontSize: 13, color: '#6B7280', marginBottom: 12 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemPrice: { fontSize: 16, fontWeight: '700', color: '#3E1F08' },
  quantityControl: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderRadius: 8, padding: 4 },
  quantityBtn: { width: 28, height: 28, borderRadius: 6, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
  quantityText: { width: 32, textAlign: 'center', fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  checkoutSection: { backgroundColor: '#FFF', padding: 24, borderTopLeftRadius: 24, borderTopRightRadius: 24, shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 10 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  totalLabel: { fontSize: 14, color: '#6B7280' },
  totalAmount: { fontSize: 24, fontWeight: '700', color: '#1A1A1A' },
  checkoutButton: { backgroundColor: '#3E1F08', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, borderRadius: 16, gap: 8 },
  checkoutButtonDisabled: { backgroundColor: '#D1D5DB' },
  checkoutButtonText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
