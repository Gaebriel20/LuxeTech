import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { supabase } from '../../lib/supabase';
import { LinearGradient } from 'expo-linear-gradient';

export default function MyAddressesScreen() {
  const router = useRouter();
  const [addresses, setAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      fetchAddresses();
    }, [])
  );

  const fetchAddresses = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('addresses')
          .select('*')
          .eq('user_id', user.id)
          .order('is_default', { ascending: false });
        
        if (data) {
          // Safety check: if multiple addresses somehow got marked as default in the past, clean them up
          const defaultCount = data.filter(a => a.is_default).length;
          if (defaultCount > 1) {
            // Unset all except the first one
            const firstDefault = data.find(a => a.is_default);
            await supabase.from('addresses').update({ is_default: false }).eq('user_id', user.id).neq('id', firstDefault.id);
            
            // Re-fetch after cleaning up
            const { data: cleanedData } = await supabase
              .from('addresses')
              .select('*')
              .eq('user_id', user.id)
              .order('is_default', { ascending: false });
            
            if (cleanedData) setAddresses(cleanedData);
          } else {
            setAddresses(data);
          }
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSetDefault = async (address: any) => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Unset all previous defaults
      await supabase.from('addresses').update({ is_default: false }).eq('user_id', user.id);
      
      // Set new default
      await supabase.from('addresses').update({ is_default: true }).eq('id', address.id);
      
      // Sync to profile
      await supabase.from('profiles').update({
        street_address: address.street_address,
        city: address.city,
        zip_code: address.zip_code
      }).eq('id', user.id);

      // Alert.alert('Success', 'Default address updated.');
      fetchAddresses();
    } catch (e) {
      Alert.alert('Error', 'Failed to update default address.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Addresses</Text>
        <View style={{ width: 44 }} />
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#3E1F08" />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          {addresses.length > 0 ? (
            addresses.map(address => (
              <View 
                key={address.id} 
                style={[styles.addressCard, address.is_default && styles.addressCardActive]}
              >
                <View style={styles.addressHeader}>
                  <View style={styles.addressLabel}>
                    <Ionicons name={address.label === 'Home' ? 'home' : 'business'} size={16} color="#3E1F08" style={{ marginRight: 6 }} />
                    <Text style={styles.addressLabelText}>{address.label || 'Home'}</Text>
                  </View>
                  <TouchableOpacity onPress={() => router.push(`/profile/add-address?id=${address.id}`)}>
                    <Text style={styles.editText}>Edit</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.addressName}>{address.name}</Text>
                <Text style={styles.addressText}>{address.street_address}</Text>
                <Text style={styles.addressText}>{address.city}, {address.zip_code}</Text>

                <View style={styles.divider} />

                <TouchableOpacity 
                  style={styles.defaultActionRow}
                  onPress={() => !address.is_default && handleSetDefault(address)}
                  activeOpacity={address.is_default ? 1 : 0.7}
                >
                  {address.is_default ? (
                    <>
                      <Ionicons name="radio-button-on" size={24} color="#3E1F08" />
                      <Text style={styles.defaultActionTextActive}>Default Checkout Address</Text>
                    </>
                  ) : (
                    <>
                      <Ionicons name="radio-button-off" size={24} color="#9CA3AF" />
                      <Text style={styles.defaultActionText}>Set as Default</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconBg}>
                <Ionicons name="location-outline" size={48} color="#3E1F08" />
              </View>
              <Text style={styles.emptyText}>No addresses saved yet</Text>
              <Text style={styles.emptySub}>Add a delivery address to make checkout faster</Text>
            </View>
          )}

          <TouchableOpacity 
            activeOpacity={0.8}
            style={styles.addButtonContainer} 
            onPress={() => router.push('/profile/add-address')}
          >
            <LinearGradient colors={['#3E1F08', '#5C2E0F']} style={styles.addButton}>
              <Ionicons name="add" size={24} color="white" />
              <Text style={styles.addButtonText}>Add New Address</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16 },
  backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  scrollContent: { padding: 24 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  addressCard: { 
    backgroundColor: '#FFF', borderRadius: 24, padding: 24, 
    borderWidth: 2, borderColor: '#E5E7EB',
    shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.04, shadowRadius: 16, elevation: 2, 
    marginBottom: 24 
  },
  addressCardActive: {
    borderColor: '#3E1F08',
    backgroundColor: '#F9FAFB'
  },
  addressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  addressLabel: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5E0C0', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  addressLabelText: { fontSize: 13, fontWeight: '700', color: '#3E1F08' },
  editText: { fontSize: 14, fontWeight: '700', color: '#3E1F08', textDecorationLine: 'underline' },
  
  addressName: { fontSize: 18, fontWeight: '700', color: '#1A1A1A', marginBottom: 8 },
  addressText: { fontSize: 15, color: '#6B7280', marginBottom: 6, lineHeight: 22 },
  
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 16 },
  defaultActionRow: { flexDirection: 'row', alignItems: 'center' },
  defaultActionText: { fontSize: 15, fontWeight: '600', color: '#6B7280', marginLeft: 8 },
  defaultActionTextActive: { fontSize: 15, fontWeight: '700', color: '#3E1F08', marginLeft: 8 },
  
  emptyContainer: { alignItems: 'center', marginTop: 60, marginBottom: 60 },
  emptyIconBg: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#F5E0C0', justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  emptyText: { fontSize: 18, color: '#1A1A1A', fontWeight: '700', marginBottom: 8 },
  emptySub: { fontSize: 14, color: '#6B7280', textAlign: 'center', paddingHorizontal: 32 },
  
  addButtonContainer: { borderRadius: 16, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.25, shadowRadius: 16, elevation: 5 },
  addButton: { flexDirection: 'row', height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  addButtonText: { color: 'white', fontSize: 16, fontWeight: '700', marginLeft: 8 }
});
