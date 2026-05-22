import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function CartTab() {
  const router = useRouter();
  
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.cartItem}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop' }} style={styles.itemImage} />
          <View style={styles.itemDetails}>
            <Text style={styles.itemName}>Airpods- Max</Text>
            <Text style={styles.itemColor}>Pink</Text>
            <Text style={styles.itemPrice}>$549.00</Text>
          </View>
          <View style={styles.quantityControl}>
            <TouchableOpacity style={styles.qtyButton}><Ionicons name="remove" size={16} /></TouchableOpacity>
            <Text style={styles.qtyText}>1</Text>
            <TouchableOpacity style={styles.qtyButton}><Ionicons name="add" size={16} /></TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalAmount}>$549.00</Text>
        </View>
        <TouchableOpacity style={styles.checkoutButton} onPress={() => router.push('/checkout')}>
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { padding: 24, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#1A1A1A' },
  content: { padding: 24 },
  cartItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  itemImage: { width: 80, height: 80, borderRadius: 16, backgroundColor: '#F4F6F8' },
  itemDetails: { flex: 1, marginLeft: 16 },
  itemName: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  itemColor: { fontSize: 14, color: '#6b7280', marginBottom: 8 },
  itemPrice: { fontSize: 16, fontWeight: '800', color: '#1A1A1A' },
  quantityControl: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F4F6F8', borderRadius: 20, padding: 4 },
  qtyButton: { width: 28, height: 28, backgroundColor: 'white', borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  qtyText: { marginHorizontal: 12, fontWeight: '600', fontSize: 14 },
  footer: { padding: 24, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  totalLabel: { fontSize: 18, color: '#6b7280', fontWeight: '500' },
  totalAmount: { fontSize: 24, fontWeight: '800', color: '#1A1A1A' },
  checkoutButton: { backgroundColor: '#0A2B1D', padding: 18, borderRadius: 28, alignItems: 'center' },
  checkoutText: { color: 'white', fontSize: 16, fontWeight: '700' },
});
