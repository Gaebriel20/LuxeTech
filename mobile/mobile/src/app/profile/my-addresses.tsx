import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const initialAddresses = [
  {
    id: 1,
    label: 'Home',
    isDefault: true,
    name: 'Jane Doe',
    line1: '123 Innovation Drive, Apt 4B',
    line2: 'Silicon Valley, CA 94025',
    country: 'United States',
  },
  {
    id: 2,
    label: 'Work',
    isDefault: false,
    name: 'Jane Doe',
    line1: '456 Corporate Plaza, Floor 12',
    line2: 'San Francisco, CA 94105',
    country: 'United States',
  },
  {
    id: 3,
    label: 'Vacation Home',
    isDefault: false,
    name: 'Jane Doe',
    line1: '789 Ocean Breeze Way',
    line2: 'Malibu, CA 90265',
    country: 'United States',
  },
];

export default function MyAddresses() {
  const router = useRouter();
  const [addresses, setAddresses] = useState(initialAddresses);

  const handleDelete = (id: number) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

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
        <Text style={styles.pageTitle}>My Addresses</Text>

        {addresses.map((addr) => (
          <View key={addr.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardLabel}>{addr.label}</Text>
              {addr.isDefault && (
                <View style={styles.defaultBadge}>
                  <Text style={styles.defaultBadgeText}>Default</Text>
                </View>
              )}
            </View>

            <Text style={styles.addrName}>{addr.name}</Text>
            <Text style={styles.addrLine}>{addr.line1}</Text>
            <Text style={styles.addrLine}>{addr.line2}</Text>
            <Text style={styles.addrLine}>{addr.country}</Text>

            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.editBtn}>
                <Ionicons name="pencil-outline" size={14} color="#374151" />
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(addr.id)}>
                <Ionicons name="trash-outline" size={14} color="#EF4444" />
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Add New Address */}
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={20} color="white" />
          <Text style={styles.addBtnText}>Add New Address</Text>
        </TouchableOpacity>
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
  content: { padding: 20, paddingBottom: 48 },
  pageTitle: { fontSize: 28, fontWeight: '800', color: '#111827', marginBottom: 24 },
  card: {
    backgroundColor: 'white', borderRadius: 14, padding: 20,
    marginBottom: 16, borderWidth: 1, borderColor: '#F3F4F6',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  cardLabel: { fontSize: 15, fontWeight: '700', color: '#111827' },
  defaultBadge: { backgroundColor: '#0A2B1D', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  defaultBadgeText: { fontSize: 12, fontWeight: '700', color: 'white' },
  addrName: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 2 },
  addrLine: { fontSize: 14, color: '#6B7280', lineHeight: 20 },
  cardActions: { flexDirection: 'row', gap: 20, marginTop: 16 },
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  editText: { fontSize: 13, fontWeight: '600', color: '#374151' },
  deleteBtn: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  deleteText: { fontSize: 13, fontWeight: '600', color: '#EF4444' },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, backgroundColor: '#0A2B1D', height: 56, borderRadius: 30, marginTop: 8,
  },
  addBtnText: { color: 'white', fontSize: 16, fontWeight: '700' },
});
