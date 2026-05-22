import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function CheckoutScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Review Item And Shipping</Text>
          
          <View style={styles.itemCard}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop' }} 
              style={styles.itemImage}
            />
            
            <View style={styles.itemDetails}>
              <Text style={styles.itemName}>Airpods- Max</Text>
              <Text style={styles.itemColor}>Color: Pink</Text>
              
              <Text style={styles.itemPrice}>$549.00</Text>
              <Text style={styles.itemQuantity}>Quantity: 01</Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, { borderBottomWidth: 0, paddingTop: 0 }]}>
          <TouchableOpacity style={styles.checkboxContainer}>
            <View style={styles.checkbox} />
            <Text style={styles.checkboxLabel}>Returning Customer?</Text>
          </TouchableOpacity>

          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Delivery Information</Text>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardName}>Wade Warren</Text>
            <Text style={styles.cardText}>
              4140 Parker Rd. Allentown, New{'\n'}
              Mexico 31134{'\n'}
              +447700960054{'\n'}
              Warren@mail.com
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Order Summary</Text>
            <View style={styles.couponContainer}>
              <TextInput 
                style={styles.couponInput} 
                placeholder="Enter Coupon Code" 
                placeholderTextColor="#9ca3af"
              />
              <TouchableOpacity style={styles.applyButton} onPress={() => alert('Coupon Applied!')}>
                <Text style={styles.applyButtonText}>Apply coupon</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Payment Details</Text>
          
          <View style={styles.radioGroup}>
            {['Cash on Delivery', 'Shopcart Card', 'Paypal', 'Credit or Debit card'].map((option, index) => (
              <TouchableOpacity key={option} style={styles.radioOption}>
                <View style={[styles.radio, index === 3 && styles.radioSelected]}>
                  {index === 3 && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.cardIconsRow}>
            <View style={styles.cardIconBox} />
            <View style={styles.cardIconBox} />
            <View style={styles.cardIconBox} />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email*</Text>
            <TextInput style={styles.input} placeholder="Type here..." placeholderTextColor="#9ca3af" />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Card Holder Name*</Text>
            <TextInput style={styles.input} placeholder="Type here..." placeholderTextColor="#9ca3af" />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Card Number*</Text>
            <View style={styles.inputWithIcon}>
              <Ionicons name="card-outline" size={20} color="#6b7280" style={styles.inputIcon} />
              <TextInput style={styles.inputFieldWithIcon} placeholder="0000****1245" placeholderTextColor="#9ca3af" />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 16 }]}>
              <Text style={styles.inputLabel}>Expiry</Text>
              <TextInput style={styles.input} placeholder="MM/YY" placeholderTextColor="#9ca3af" />
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>CVC</Text>
              <TextInput style={styles.input} placeholder="000" placeholderTextColor="#9ca3af" />
            </View>
          </View>

          <View style={styles.summaryBreakdown}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Sub Total</Text>
              <Text style={styles.summaryValue}>$549.00</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tax(10%)</Text>
              <Text style={styles.summaryValue}>$54.90</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Coupon Discount</Text>
              <Text style={styles.summaryValue}>-$54.90</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping Cost</Text>
              <Text style={styles.summaryValue}>-$0.00</Text>
            </View>
            
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>=$494.10</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.payButton} onPress={() => {
          alert('Payment Successful!');
          router.replace('/home');
        }}>
          <Text style={styles.payButtonText}>Pay $494.10</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  section: {
    padding: 24,
    borderBottomWidth: 8,
    borderBottomColor: '#F4F6F8',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  itemCard: {
    gap: 16,
  },
  itemImage: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#F4F6F8',
    borderRadius: 16,
  },
  itemDetails: {
    marginTop: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    color: '#1A1A1A',
  },
  itemColor: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  itemPrice: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
    color: '#1A1A1A',
  },
  itemQuantity: {
    fontSize: 14,
    color: '#6b7280',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 24,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    marginRight: 12,
  },
  checkboxLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  editButton: {
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  editButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  card: {
    backgroundColor: '#F4F6F8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  cardName: {
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 8,
    color: '#1A1A1A',
  },
  cardText: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
    color: '#1A1A1A',
  },
  couponContainer: {
    flexDirection: 'row',
    position: 'relative',
    height: 48,
  },
  couponInput: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingRight: 120,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  applyButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#0A2B1D',
    borderRadius: 24,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  applyButtonText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 14,
  },
  radioGroup: {
    marginBottom: 24,
    gap: 16,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: '#0A2B1D',
    borderWidth: 2,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0A2B1D',
  },
  radioLabel: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  cardIconsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  cardIconBox: {
    width: 40,
    height: 24,
    backgroundColor: '#F4F6F8',
    borderRadius: 4,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: '#1A1A1A',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 48,
    backgroundColor: '#F4F6F8',
    fontSize: 14,
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    backgroundColor: '#F4F6F8',
    height: 48,
  },
  inputIcon: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  inputFieldWithIcon: {
    flex: 1,
    height: '100%',
    paddingRight: 16,
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 32,
  },
  summaryBreakdown: {
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    marginBottom: 24,
    gap: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 5,
  },
  payButton: {
    backgroundColor: '#0A2B1D',
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  payButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
