import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function PaymentMethodsScreen() {
  const router = useRouter();

  const methods = [
    { id: 'gcash', name: 'GCash', icon: 'phone-portrait-outline', desc: 'Link your GCash account' },
    { id: 'paymaya', name: 'PayMaya', icon: 'wallet-outline', desc: 'Link your PayMaya account' },
    { id: 'credit', name: 'Credit Card', icon: 'card-outline', desc: 'Visa, Mastercard, JCB' },
    { id: 'debit', name: 'Debit Card', icon: 'card-outline', desc: 'Link your bank account' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Add a Payment Method</Text>
        
        {methods.map((method) => (
          <TouchableOpacity 
            key={method.id}
            style={styles.card}
            onPress={() => router.push(`/profile/add-payment-method?method=${method.id}&name=${method.name}`)}
          >
            <View style={styles.cardLeft}>
              <View style={styles.iconContainer}>
                <Ionicons name={method.icon as any} size={24} color="#3E1F08" />
              </View>
              <View>
                <Text style={styles.methodName}>{method.name}</Text>
                <Text style={styles.methodDesc}>{method.desc}</Text>
              </View>
            </View>
            <Ionicons name="add-circle" size={28} color="#3E1F08" />
          </TouchableOpacity>
        ))}
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 16 },
  backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  content: { padding: 24 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 16, marginLeft: 4 },
  
  card: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFF', padding: 16, borderRadius: 20, marginBottom: 16, borderWidth: 1, borderColor: '#E5E7EB', shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  iconContainer: { width: 52, height: 52, borderRadius: 16, backgroundColor: '#F5E0C0', justifyContent: 'center', alignItems: 'center' },
  methodName: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  methodDesc: { fontSize: 13, color: '#6B7280' },
});
