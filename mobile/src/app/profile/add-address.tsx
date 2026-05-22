import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function AddAddressScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [label, setLabel] = useState('Home');
  const [loading, setLoading] = useState(false);
  const [isDefault, setIsDefault] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchAddress = async () => {
        try {
          setLoading(true);
          const { data, error } = await supabase.from('addresses').select('*').eq('id', id).single();
          if (data) {
            setStreet(data.street_address);
            setCity(data.city);
            setZipCode(data.zip_code);
            setLabel(data.label);
            setIsDefault(data.is_default);
          }
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      };
      fetchAddress();
    }
  }, [id]);

  const handleSave = async () => {
    if (!street || !city || !zipCode) {
      Alert.alert('Missing Info', 'Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        Alert.alert('Sign In Required', 'You must be signed in to add an address');
        return;
      }

      const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();

      if (id) {
        // Edit mode
        await supabase.from('addresses').update({
          label: label,
          street_address: street,
          city: city,
          zip_code: zipCode
        }).eq('id', id);

        if (isDefault) {
          await supabase.from('profiles').update({
            street_address: street,
            city: city,
            zip_code: zipCode
          }).eq('id', user.id);
        }

        // Alert.alert('Success', 'Address updated successfully!');
      } else {
        // Add mode
        await supabase.from('addresses').update({ is_default: false }).eq('user_id', user.id);

        const { error } = await supabase.from('addresses').insert({
          user_id: user.id,
          label: label,
          name: profile?.full_name || 'User',
          phone: profile?.phone || '',
          street_address: street,
          city: city,
          zip_code: zipCode,
          is_default: true
        });

        if (error) throw error;

        await supabase.from('profiles').update({
          street_address: street,
          city: city,
          zip_code: zipCode
        }).eq('id', user.id);
        
        // Alert.alert('Success', 'Address added successfully!');
      }

      router.back();
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to save address');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={24} color="#3E1F08" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{id ? 'Edit Address' : 'Add New Address'}</Text>
            <View style={{ width: 44 }} />
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.inputLabel}>Label (e.g., Home, Work)</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="home-outline" size={20} color="#9ca3af" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Home"
                value={label}
                onChangeText={setLabel}
              />
            </View>

            <Text style={styles.inputLabel}>Street Address</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="map-outline" size={20} color="#9ca3af" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="123 Main St, Apt 4B"
                value={street}
                onChangeText={setStreet}
              />
            </View>

            <Text style={styles.inputLabel}>City</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="business-outline" size={20} color="#9ca3af" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Manila"
                value={city}
                onChangeText={setCity}
              />
            </View>

            <Text style={styles.inputLabel}>Zip Code</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={20} color="#9ca3af" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="1000"
                value={zipCode}
                onChangeText={setZipCode}
                keyboardType="numeric"
              />
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
              <Text style={styles.saveButtonText}>{loading ? 'Saving...' : 'Save Address'}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16 },
  backBtn: { width: 44, height: 44, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#3E1F08' },
  formContainer: { paddingHorizontal: 24, paddingTop: 20 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: '#3E1F08', marginBottom: 8, marginTop: 16 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#E5E0D8', height: 56 },
  inputIcon: { paddingHorizontal: 16 },
  input: { flex: 1, fontSize: 16, color: '#1A1A1A' },
  saveButton: { backgroundColor: '#3E1F08', height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginTop: 40, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
  saveButtonText: { color: 'white', fontSize: 16, fontWeight: '700' }
});
