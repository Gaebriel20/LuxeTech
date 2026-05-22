import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function PaymentMethods() {
  const router = useRouter();
  const [applePay, setApplePay] = useState(true);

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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Title Card */}
        <View style={styles.titleCard}>
          <Text style={styles.pageTitle}>Payment Methods</Text>
          <Text style={styles.pageSubtitle}>
            Securely manage your saved cards and preferred digital wallets for a faster checkout experience.
          </Text>
        </View>

        {/* Credit & Debit Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>CREDIT & DEBIT CARDS</Text>

          {/* Primary Card - dark */}
          <View style={styles.primaryCard}>
            <View style={styles.primaryCardTop}>
              <Ionicons name="radio-button-on" size={28} color="rgba(255,255,255,0.7)" />
              <Text style={styles.visaText}>VISA</Text>
            </View>
            <Text style={styles.cardNumber}>•••• •••• •••• 4242</Text>
            <View style={styles.primaryCardBottom}>
              <View>
                <Text style={styles.cardMeta}>CARDHOLDER</Text>
                <Text style={styles.cardMetaValue}>Alex Morgan</Text>
              </View>
              <View>
                <Text style={styles.cardMeta}>EXPIRES</Text>
                <Text style={styles.cardMetaValue}>12/26</Text>
              </View>
            </View>
          </View>

          {/* Secondary Card */}
          <View style={styles.secondaryCard}>
            <View style={styles.mastercardLogo}>
              <View style={[styles.mcCircle, { backgroundColor: '#EB001B' }]} />
              <View style={[styles.mcCircle, { backgroundColor: '#F79E1B', marginLeft: -10 }]} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.secondaryCardName}>Mastercard •••• 8812</Text>
              <Text style={styles.secondaryCardExp}>Expires 08/25</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="trash-outline" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Digital Wallets */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>DIGITAL WALLETS</Text>

          {/* Apple Pay */}
          <View style={styles.walletRow}>
            <View style={styles.walletIcon}>
              <Ionicons name="logo-apple" size={22} color="white" />
            </View>
            <Text style={styles.walletName}>Apple Pay</Text>
            <TouchableOpacity
              onPress={() => setApplePay(!applePay)}
              style={[styles.walletToggle, applePay && styles.walletToggleActive]}
            >
              {applePay && <Ionicons name="checkmark" size={16} color="white" />}
            </TouchableOpacity>
          </View>

          {/* PayPal */}
          <View style={styles.walletRow}>
            <View style={[styles.walletIcon, { backgroundColor: '#003087' }]}>
              <Text style={{ color: 'white', fontWeight: '900', fontSize: 14 }}>P</Text>
            </View>
            <Text style={styles.walletName}>PayPal</Text>
            <TouchableOpacity style={styles.linkBtn}>
              <Text style={styles.linkBtnText}>Link Account</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Add Payment Method */}
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add-circle-outline" size={20} color="white" />
          <Text style={styles.addBtnText}>Add Payment Method</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 14, backgroundColor: 'white',
    borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#111827' },
  content: { padding: 16, paddingBottom: 48 },
  titleCard: {
    backgroundColor: 'white', borderRadius: 14, padding: 20,
    marginBottom: 16, borderWidth: 1, borderStyle: 'dashed', borderColor: '#D1D5DB',
  },
  pageTitle: { fontSize: 22, fontWeight: '800', color: '#111827', marginBottom: 8 },
  pageSubtitle: { fontSize: 13, color: '#6B7280', lineHeight: 20 },
  section: {
    backgroundColor: 'white', borderRadius: 14, padding: 16,
    marginBottom: 16, borderWidth: 1, borderStyle: 'dashed', borderColor: '#D1D5DB',
  },
  sectionLabel: { fontSize: 11, fontWeight: '700', color: '#9CA3AF', letterSpacing: 1, marginBottom: 16 },
  // Primary card
  primaryCard: {
    backgroundColor: '#0A2B1D', borderRadius: 16, padding: 20, marginBottom: 12,
  },
  primaryCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  visaText: { fontSize: 20, fontWeight: '800', color: 'white', letterSpacing: 2 },
  cardNumber: { fontSize: 17, color: 'white', letterSpacing: 3, marginBottom: 20 },
  primaryCardBottom: { flexDirection: 'row', justifyContent: 'space-between' },
  cardMeta: { fontSize: 10, color: 'rgba(255,255,255,0.6)', letterSpacing: 1, marginBottom: 4 },
  cardMetaValue: { fontSize: 13, fontWeight: '700', color: 'white' },
  // Secondary card
  secondaryCard: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: '#F3F4F6', gap: 12,
  },
  mastercardLogo: { flexDirection: 'row', alignItems: 'center' },
  mcCircle: { width: 24, height: 24, borderRadius: 12, opacity: 0.95 },
  secondaryCardName: { fontSize: 14, fontWeight: '600', color: '#111827' },
  secondaryCardExp: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  // Wallets
  walletRow: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingVertical: 14, borderTopWidth: 1, borderTopColor: '#F3F4F6',
  },
  walletIcon: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: '#111827',
    justifyContent: 'center', alignItems: 'center',
  },
  walletName: { flex: 1, fontSize: 15, fontWeight: '600', color: '#111827' },
  walletToggle: {
    width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: '#D1D5DB',
    justifyContent: 'center', alignItems: 'center',
  },
  walletToggleActive: { backgroundColor: '#0A2B1D', borderColor: '#0A2B1D' },
  linkBtn: { borderWidth: 1.5, borderColor: '#D1D5DB', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20 },
  linkBtnText: { fontSize: 13, fontWeight: '600', color: '#374151' },
  // Add button
  addBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, backgroundColor: '#0A2B1D', height: 56, borderRadius: 30,
  },
  addBtnText: { color: 'white', fontSize: 16, fontWeight: '700' },
});
