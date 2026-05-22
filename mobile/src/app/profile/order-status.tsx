import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function OrderStatusScreen() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
      if (data) setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return { bg: '#E1F4E5', text: '#198754' };
      case 'In Transit': return { bg: '#DBEAFE', text: '#1D4ED8' };
      case 'Cancelled': return { bg: '#F8D7DA', text: '#DC3545' };
      default: return { bg: '#FFF3CD', text: '#856404' }; // Pending
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    Alert.alert('Cancel Order', 'Are you sure you want to cancel this order?', [
      { text: 'No', style: 'cancel' },
      { 
        text: 'Yes, Cancel', 
        style: 'destructive',
        onPress: async () => {
          try {
            const { error } = await supabase.from('orders').update({ status: 'Cancelled' }).eq('id', orderId);
            if (error) throw error;
            // Alert.alert('Success', 'Order cancelled successfully.');
            fetchOrders();
          } catch (e: any) {
            Alert.alert('Error', 'Failed to cancel order: ' + e.message);
          }
        }
      }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Status</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color="#3E1F08" style={{ marginTop: 40 }} />
        ) : orders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={64} color="#D1D5DB" />
            <Text style={styles.emptyText}>You have no orders yet.</Text>
            <TouchableOpacity style={styles.shopBtn} onPress={() => router.push('/(tabs)')}>
              <Text style={styles.shopBtnText}>Start Shopping</Text>
            </TouchableOpacity>
          </View>
        ) : (
          orders.map(order => {
            const colors = getStatusColor(order.status);
            const isExpanded = expandedOrderId === order.id;
            
            return (
              <TouchableOpacity 
                key={order.id} 
                style={styles.orderCard}
                activeOpacity={0.8}
                onPress={() => setExpandedOrderId(isExpanded ? null : order.id)}
              >
                <View style={styles.orderHeader}>
                  <Text style={styles.orderId}>Order #{order.id.split('-')[0].toUpperCase()}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: colors.bg }]}>
                    <Text style={[styles.statusText, { color: colors.text }]}>{order.status}</Text>
                  </View>
                </View>
                
                <View style={styles.orderRow}>
                  <Text style={styles.label}>Date:</Text>
                  <Text style={styles.value}>{new Date(order.created_at).toLocaleDateString()}</Text>
                </View>
                <View style={styles.orderRow}>
                  <Text style={styles.label}>Payment Method:</Text>
                  <Text style={styles.value}>{order.payment_method?.toUpperCase() || 'COD'}</Text>
                </View>
                <View style={styles.orderRow}>
                  <Text style={styles.label}>Total Amount:</Text>
                  <Text style={[styles.value, { fontWeight: '700', color: '#3E1F08' }]}>₱{Number(order.total).toFixed(2)}</Text>
                </View>

                {isExpanded && (
                  <View style={styles.expandedDetails}>
                    <Text style={styles.expandedTitle}>Items in this Order</Text>
                    {order.items?.map((item: any, index: number) => (
                      <View key={index} style={styles.itemRow}>
                        <Image source={{ uri: item.products?.image_url || 'https://via.placeholder.com/150' }} style={styles.itemImg} />
                        <View style={styles.itemInfo}>
                          <Text style={styles.itemName} numberOfLines={2}>{item.products?.name}</Text>
                          <Text style={styles.itemVariant}>Color: {item.color}</Text>
                          <View style={styles.itemPriceRow}>
                            <Text style={styles.itemPrice}>₱{item.products?.price}</Text>
                            <Text style={styles.itemQty}>x{item.quantity}</Text>
                          </View>
                        </View>
                      </View>
                    ))}

                    {order.status === 'In Transit' && (
                      <TouchableOpacity style={styles.cancelBtn} onPress={() => handleCancelOrder(order.id)}>
                        <Text style={styles.cancelBtnText}>Cancel Order</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
                
                <View style={styles.expandHint}>
                  <Ionicons name={isExpanded ? 'chevron-up' : 'chevron-down'} size={20} color="#9CA3AF" />
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 16, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F9FAFB', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A1A' },
  content: { padding: 24 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 100 },
  emptyText: { fontSize: 16, color: '#6B7280', marginTop: 16, marginBottom: 24 },
  shopBtn: { backgroundColor: '#3E1F08', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  shopBtnText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  orderCard: { backgroundColor: '#FFF', borderRadius: 16, padding: 20, marginBottom: 16, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 2 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  orderId: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: '700' },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  label: { fontSize: 14, color: '#6B7280' },
  value: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' },
  
  expandHint: { alignItems: 'center', marginTop: 8 },
  expandedDetails: { marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  expandedTitle: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginBottom: 12 },
  itemRow: { flexDirection: 'row', marginBottom: 12, backgroundColor: '#F9FAFB', padding: 12, borderRadius: 12 },
  itemImg: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  itemInfo: { flex: 1, justifyContent: 'center' },
  itemName: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginBottom: 4 },
  itemVariant: { fontSize: 12, color: '#6B7280', marginBottom: 6 },
  itemPriceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemPrice: { fontSize: 14, fontWeight: '700', color: '#3E1F08' },
  itemQty: { fontSize: 13, color: '#6B7280', fontWeight: '600' },
  
  cancelBtn: { marginTop: 16, backgroundColor: '#FEF2F2', paddingVertical: 12, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#FCA5A5' },
  cancelBtnText: { color: '#DC2626', fontSize: 14, fontWeight: '700' }
});
