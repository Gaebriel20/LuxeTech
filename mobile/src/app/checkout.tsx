import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { supabase } from '../lib/supabase';

import { useFocusEffect } from '@react-navigation/native';

export default function CheckoutScreen() {
  const router = useRouter();
  const { items } = useLocalSearchParams();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [paymentDetails, setPaymentDetails] = useState({
    gcash: '',
    paymaya: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  useFocusEffect(
    React.useCallback(() => {
      const fetchData = async () => {
        try {
          const { data: { user } } = await supabase.auth.getUser();
          if (!user) return;

          const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single();
          setProfile(profileData);

          const { data: cartData } = await supabase
            .from('cart_items')
            .select(`id, quantity, color, product_id, products ( id, name, price, image_url )`)
            .eq('user_id', user.id);

          if (cartData) {
            if (items) {
              const selectedIds = (items as string).split(',');
              setCartItems(cartData.filter(item => selectedIds.includes(item.id)));
            } else {
              setCartItems(cartData);
            }
          }
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [items])
  );

  const subtotal = cartItems.reduce((sum, item) => sum + (Number(item.products?.price || 0) * item.quantity), 0);
  const shipping = 250;
  const total = subtotal + shipping;

  const handlePlaceOrder = async () => {
    if (!profile?.street_address || !profile?.city) {
      alert('Please update your shipping address in your profile first');
      router.push('/profile/my-addresses');
      return;
    }

    if (paymentMethod === 'gcash' && !paymentDetails.gcash) {
      alert('Please enter your GCash mobile number');
      return;
    }
    if (paymentMethod === 'paymaya' && !paymentDetails.paymaya) {
      alert('Please enter your PayMaya mobile number');
      return;
    }
    if (paymentMethod === 'card' && (!paymentDetails.cardNumber || !paymentDetails.cardExpiry || !paymentDetails.cardCvv)) {
      alert('Please complete your credit/debit card details');
      return;
    }

    setPlacingOrder(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error: orderError } = await supabase.from('orders').insert([{
        user_id: user.id,
        total,
        status: 'In Transit',
        shipping_address: `${profile.street_address}, ${profile.city}, ${profile.zip_code}`,
        payment_method: paymentMethod,
        items: cartItems
      }]);

      if (orderError) throw orderError;

      // Only delete the items that were checked out
      const itemIds = cartItems.map(item => item.id);
      await supabase.from('cart_items').delete().in('id', itemIds);

      // alert('Order placed successfully!');
      router.replace('/profile/order-status');
    } catch (error: any) {
      alert('Error placing order: ' + error.message);
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
          <View style={{ width: 40 }} />
        </View>
        <ActivityIndicator size="large" color="#3E1F08" style={{ marginTop: 100 }} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Shipping Address */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Shipping Address</Text>
            <TouchableOpacity onPress={() => router.push('/profile/my-addresses')}>
              <Text style={styles.editBtn}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.card}>
            {profile?.street_address && profile?.city ? (
              <>
                <Text style={styles.name}>{profile.full_name}</Text>
                <Text style={styles.text}>{profile.street_address}</Text>
                <Text style={styles.text}>{profile.city}, {profile.zip_code}</Text>
                <Text style={styles.text}>{profile.phone}</Text>
              </>
            ) : (
              <Text style={styles.errorText}>No shipping address provided. Please update your profile.</Text>
            )}
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.card}>
            {cartItems.map(item => (
              <View key={item.id} style={styles.summaryItem}>
                <Text style={styles.summaryName} numberOfLines={1}>
                  {item.quantity}x {item.products?.name} ({item.color})
                </Text>
                <Text style={styles.summaryPrice}>₱{(Number(item.products?.price || 0) * item.quantity).toFixed(2)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          
          <View style={styles.paymentMethodWrapper}>
            <TouchableOpacity 
              style={[styles.paymentCard, paymentMethod === 'gcash' && styles.paymentCardActive]}
              onPress={() => setPaymentMethod('gcash')}
            >
              <View style={styles.paymentCardLeft}>
                <View style={[styles.iconBox, paymentMethod === 'gcash' && styles.iconBoxActive]}>
                  <Ionicons name="phone-portrait-outline" size={20} color={paymentMethod === 'gcash' ? '#3E1F08' : '#6B7280'} />
                </View>
                <Text style={[styles.paymentCardText, paymentMethod === 'gcash' && styles.paymentCardTextActive]}>GCash</Text>
              </View>
              <Ionicons name={paymentMethod === 'gcash' ? 'radio-button-on' : 'radio-button-off'} size={24} color={paymentMethod === 'gcash' ? '#3E1F08' : '#D1D5DB'} />
            </TouchableOpacity>
            {paymentMethod === 'gcash' && (
              <View style={styles.inlineInputContainer}>
                <Text style={styles.inlineInputLabel}>Mobile Number</Text>
                <TextInput 
                  style={styles.inlineInput} 
                  placeholder="0917 123 4567" 
                  keyboardType="phone-pad" 
                  value={paymentDetails.gcash}
                  onChangeText={(text) => setPaymentDetails(prev => ({ ...prev, gcash: text }))}
                />
              </View>
            )}
          </View>
          
          <View style={styles.paymentMethodWrapper}>
            <TouchableOpacity 
              style={[styles.paymentCard, paymentMethod === 'paymaya' && styles.paymentCardActive]}
              onPress={() => setPaymentMethod('paymaya')}
            >
              <View style={styles.paymentCardLeft}>
                <View style={[styles.iconBox, paymentMethod === 'paymaya' && styles.iconBoxActive]}>
                  <Ionicons name="wallet-outline" size={20} color={paymentMethod === 'paymaya' ? '#3E1F08' : '#6B7280'} />
                </View>
                <Text style={[styles.paymentCardText, paymentMethod === 'paymaya' && styles.paymentCardTextActive]}>PayMaya</Text>
              </View>
              <Ionicons name={paymentMethod === 'paymaya' ? 'radio-button-on' : 'radio-button-off'} size={24} color={paymentMethod === 'paymaya' ? '#3E1F08' : '#D1D5DB'} />
            </TouchableOpacity>
            {paymentMethod === 'paymaya' && (
              <View style={styles.inlineInputContainer}>
                <Text style={styles.inlineInputLabel}>Mobile Number</Text>
                <TextInput 
                  style={styles.inlineInput} 
                  placeholder="0918 123 4567" 
                  keyboardType="phone-pad" 
                  value={paymentDetails.paymaya}
                  onChangeText={(text) => setPaymentDetails(prev => ({ ...prev, paymaya: text }))}
                />
              </View>
            )}
          </View>

          <View style={styles.paymentMethodWrapper}>
            <TouchableOpacity 
              style={[styles.paymentCard, paymentMethod === 'card' && styles.paymentCardActive]}
              onPress={() => setPaymentMethod('card')}
            >
              <View style={styles.paymentCardLeft}>
                <View style={[styles.iconBox, paymentMethod === 'card' && styles.iconBoxActive]}>
                  <Ionicons name="card-outline" size={20} color={paymentMethod === 'card' ? '#3E1F08' : '#6B7280'} />
                </View>
                <Text style={[styles.paymentCardText, paymentMethod === 'card' && styles.paymentCardTextActive]}>Credit / Debit Card</Text>
              </View>
              <Ionicons name={paymentMethod === 'card' ? 'radio-button-on' : 'radio-button-off'} size={24} color={paymentMethod === 'card' ? '#3E1F08' : '#D1D5DB'} />
            </TouchableOpacity>
            {paymentMethod === 'card' && (
              <View style={styles.inlineInputContainer}>
                <Text style={styles.inlineInputLabel}>Card Number</Text>
                <TextInput 
                  style={styles.inlineInput} 
                  placeholder="0000 0000 0000 0000" 
                  keyboardType="number-pad" 
                  value={paymentDetails.cardNumber}
                  onChangeText={(text) => setPaymentDetails(prev => ({ ...prev, cardNumber: text }))}
                />
                <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.inlineInputLabel}>Expiry</Text>
                    <TextInput 
                      style={styles.inlineInput} 
                      placeholder="MM/YY" 
                      value={paymentDetails.cardExpiry}
                      onChangeText={(text) => setPaymentDetails(prev => ({ ...prev, cardExpiry: text }))}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.inlineInputLabel}>CVV</Text>
                    <TextInput 
                      style={styles.inlineInput} 
                      placeholder="123" 
                      keyboardType="number-pad" 
                      secureTextEntry
                      value={paymentDetails.cardCvv}
                      onChangeText={(text) => setPaymentDetails(prev => ({ ...prev, cardCvv: text }))}
                    />
                  </View>
                </View>
              </View>
            )}
          </View>

          <View style={styles.paymentMethodWrapper}>
            <TouchableOpacity 
              style={[styles.paymentCard, paymentMethod === 'cod' && styles.paymentCardActive]}
              onPress={() => setPaymentMethod('cod')}
            >
              <View style={styles.paymentCardLeft}>
                <View style={[styles.iconBox, paymentMethod === 'cod' && styles.iconBoxActive]}>
                  <Ionicons name="cash-outline" size={20} color={paymentMethod === 'cod' ? '#3E1F08' : '#6B7280'} />
                </View>
                <Text style={[styles.paymentCardText, paymentMethod === 'cod' && styles.paymentCardTextActive]}>Cash on Delivery</Text>
              </View>
              <Ionicons name={paymentMethod === 'cod' ? 'radio-button-on' : 'radio-button-off'} size={24} color={paymentMethod === 'cod' ? '#3E1F08' : '#D1D5DB'} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Subtotal</Text>
          <Text style={styles.priceValue}>₱{subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Shipping</Text>
          <Text style={styles.priceValue}>₱{shipping.toFixed(2)}</Text>
        </View>
        <View style={[styles.priceRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₱{total.toFixed(2)}</Text>
        </View>

        <TouchableOpacity 
          style={[styles.placeOrderBtn, (!profile?.street_address || placingOrder) && styles.placeOrderBtnDisabled]}
          onPress={handlePlaceOrder}
          disabled={!profile?.street_address || placingOrder}
        >
          {placingOrder ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.placeOrderText}>Place Order</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 16, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F9FAFB', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A1A' },
  content: { flex: 1, padding: 24 },
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A1A' },
  editBtn: { fontSize: 14, fontWeight: '600', color: '#C8834A' },
  card: { backgroundColor: '#FFF', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  name: { fontSize: 16, fontWeight: '600', color: '#1A1A1A', marginBottom: 8 },
  text: { fontSize: 14, color: '#4B5563', marginBottom: 4 },
  errorText: { fontSize: 14, color: '#DC3545', fontStyle: 'italic' },
  summaryItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  summaryName: { flex: 1, fontSize: 14, color: '#4B5563', paddingRight: 16 },
  summaryPrice: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  paymentCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFF', padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E5E7EB', shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  paymentCardActive: { borderColor: '#3E1F08', backgroundColor: '#FBF6F0' },
  paymentCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center' },
  iconBoxActive: { backgroundColor: '#F5E0C0' },
  paymentCardText: { fontSize: 15, fontWeight: '500', color: '#6B7280' },
  paymentCardTextActive: { color: '#3E1F08', fontWeight: '600' },
  paymentMethodWrapper: { marginBottom: 12 },
  inlineInputContainer: { backgroundColor: '#F9FAFB', padding: 16, borderRadius: 16, marginTop: -8, marginBottom: 8, borderWidth: 1, borderColor: '#E5E7EB', borderTopWidth: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0 },
  inlineInputLabel: { fontSize: 13, fontWeight: '500', color: '#6B7280', marginBottom: 8 },
  inlineInput: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingHorizontal: 16, height: 48, fontSize: 15, color: '#1A1A1A' },
  footer: { backgroundColor: '#FFF', padding: 24, borderTopLeftRadius: 24, borderTopRightRadius: 24, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.08, shadowRadius: 16, elevation: 10 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  priceLabel: { fontSize: 14, color: '#6B7280' },
  priceValue: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  totalRow: { marginTop: 8, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#F3F4F6', marginBottom: 24 },
  totalLabel: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
  totalValue: { fontSize: 24, fontWeight: '700', color: '#3E1F08' },
  placeOrderBtn: { backgroundColor: '#3E1F08', paddingVertical: 16, borderRadius: 16, alignItems: 'center', shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.25, shadowRadius: 16, elevation: 5 },
  placeOrderBtnDisabled: { opacity: 0.5 },
  placeOrderText: { color: '#F5E0C0', fontSize: 16, fontWeight: '700' },
});
