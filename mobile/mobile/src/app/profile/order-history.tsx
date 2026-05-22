import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Image, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const orders = [
  {
    id: 'LX-9482',
    date: 'Oct 12, 2023',
    status: 'Delivered',
    product: 'Aura Noise-Canceling...',
    price: '$299.00',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop',
    canReorder: true,
  },
  {
    id: 'LX-9501',
    date: 'Nov 05, 2023',
    status: 'In Transit',
    product: 'Chrono Smartwatch Series 4',
    price: '$349.00',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop',
    canReorder: false,
  },
  {
    id: 'LX-9122',
    date: 'Aug 22, 2023',
    status: 'Delivered',
    product: 'Echo True Wireless Earbuds',
    price: '$149.00',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=100&h=100&fit=crop',
    canReorder: true,
  },
];

const StatusBadge = ({ status }: { status: string }) => {
  const isDelivered = status === 'Delivered';
  return (
    <View style={[styles.badge, isDelivered ? styles.badgeDelivered : styles.badgeTransit]}>
      <Ionicons
        name={isDelivered ? 'checkmark-circle' : 'cube-outline'}
        size={13}
        color={isDelivered ? '#059669' : '#D97706'}
      />
      <Text style={[styles.badgeText, isDelivered ? styles.badgeTextDelivered : styles.badgeTextTransit]}>
        {status}
      </Text>
    </View>
  );
};

export default function OrderHistory() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LuxeTech</Text>
        <TouchableOpacity>
          <Ionicons name="bag-outline" size={24} color="#111827" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.pageTitle}>Order History</Text>
          <Text style={styles.pageSubtitle}>Review your past purchases and track current shipments.</Text>
        </View>

        {/* Orders List */}
        {orders.map((order) => (
          <View key={order.id} style={styles.orderCard}>
            {/* Order meta */}
            <View style={styles.orderMeta}>
              <Text style={styles.orderId}>ORDER #{order.id}</Text>
              <StatusBadge status={order.status} />
            </View>
            <Text style={styles.orderDate}>Placed on {order.date}</Text>

            {/* Product row */}
            <View style={styles.productRow}>
              <Image source={{ uri: order.image }} style={styles.productImage} />
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{order.product}</Text>
                <Text style={styles.productPrice}>{order.price}</Text>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.orderActions}>
              {!order.canReorder && (
                <TouchableOpacity style={styles.trackBtn}>
                  <Text style={styles.trackBtnText}>Track Package</Text>
                </TouchableOpacity>
              )}
              {order.canReorder ? (
                <TouchableOpacity style={styles.reorderBtn}>
                  <Text style={styles.reorderBtnText}>Reorder</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={styles.detailsBtn}>
                  <Text style={styles.detailsBtnText}>View Details</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 14, backgroundColor: 'white',
    borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#111827' },
  titleSection: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 8 },
  pageTitle: { fontSize: 28, fontWeight: '800', color: '#111827', marginBottom: 8 },
  pageSubtitle: { fontSize: 14, color: '#6B7280', lineHeight: 20 },
  orderCard: {
    marginHorizontal: 20, marginTop: 20,
    paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  orderMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  orderId: { fontSize: 12, fontWeight: '600', color: '#6B7280', letterSpacing: 0.5 },
  orderDate: { fontSize: 13, color: '#6B7280', marginBottom: 16 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeDelivered: { backgroundColor: '#ECFDF5' },
  badgeTransit: { backgroundColor: '#FFFBEB' },
  badgeText: { fontSize: 12, fontWeight: '600' },
  badgeTextDelivered: { color: '#059669' },
  badgeTextTransit: { color: '#D97706' },
  productRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  productImage: { width: 64, height: 64, borderRadius: 10, backgroundColor: '#F3F4F6' },
  productInfo: { flex: 1 },
  productName: { fontSize: 15, fontWeight: '600', color: '#111827', marginBottom: 4 },
  productPrice: { fontSize: 14, color: '#374151' },
  orderActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  trackBtn: { padding: 4 },
  trackBtnText: { fontSize: 13, fontWeight: '600', color: '#0A2B1D', textDecorationLine: 'underline' },
  reorderBtn: { marginLeft: 'auto', backgroundColor: '#0A2B1D', paddingHorizontal: 28, paddingVertical: 10, borderRadius: 24 },
  reorderBtnText: { color: 'white', fontSize: 14, fontWeight: '700' },
  detailsBtn: { borderWidth: 1.5, borderColor: '#D1D5DB', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 24 },
  detailsBtnText: { color: '#374151', fontSize: 14, fontWeight: '600' },
});
