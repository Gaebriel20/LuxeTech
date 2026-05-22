import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function AddPaymentMethodScreen() {
  const router = useRouter();
  const { method, name: methodName } = useLocalSearchParams();
  
  const isEwallet = method === 'gcash' || method === 'paymaya';

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (isEwallet) {
      if (!mobileNumber) {
        Alert.alert('Missing Info', 'Please enter your mobile number');
        return;
      }
    } else {
      if (!cardNumber || !expiry || !cvv || !name) {
        Alert.alert('Missing Info', 'Please enter your payment details');
        return;
      }
    }

    // Since we don't have a real payment gateway yet, just mock success
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Alert.alert('Success', 'Payment method added successfully!');
      router.back();
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={24} color="#3E1F08" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Add {methodName || 'Card'}</Text>
            <View style={{ width: 44 }} />
          </View>

          <View style={styles.formContainer}>
            {isEwallet ? (
              <>
                <View style={[styles.cardPreview, { backgroundColor: method === 'gcash' ? '#007DFE' : '#143159' }]}>
                  <Ionicons name={method === 'gcash' ? 'phone-portrait-outline' : 'wallet-outline'} size={40} color="#FFF" style={{ marginBottom: 16 }} />
                  <Text style={styles.cardNumberPreview}>
                    {mobileNumber ? mobileNumber : '09XX XXX XXXX'}
                  </Text>
                  <Text style={styles.cardPreviewValue}>{methodName}</Text>
                </View>

                <Text style={styles.inputLabel}>Mobile Number</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="0917 123 4567"
                    value={mobileNumber}
                    onChangeText={setMobileNumber}
                    keyboardType="phone-pad"
                    maxLength={11}
                  />
                </View>
              </>
            ) : (
              <>
                <View style={styles.cardPreview}>
                  <Ionicons name="card" size={40} color="#F5E0C0" style={{ marginBottom: 16 }} />
                  <Text style={styles.cardNumberPreview}>
                    {cardNumber ? cardNumber.replace(/(\d{4})/g, '$1 ').trim() : '•••• •••• •••• ••••'}
                  </Text>
                  <View style={styles.cardPreviewFooter}>
                    <View>
                      <Text style={styles.cardPreviewLabel}>Card Holder</Text>
                      <Text style={styles.cardPreviewValue}>{name || 'YOUR NAME'}</Text>
                    </View>
                    <View>
                      <Text style={styles.cardPreviewLabel}>Expires</Text>
                      <Text style={styles.cardPreviewValue}>{expiry || 'MM/YY'}</Text>
                    </View>
                  </View>
                </View>

                <Text style={styles.inputLabel}>Name on Card</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="John Doe"
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                  />
                </View>

                <Text style={styles.inputLabel}>Card Number</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="0000 0000 0000 0000"
                    value={cardNumber}
                    onChangeText={setCardNumber}
                    keyboardType="numeric"
                    maxLength={16}
                  />
                </View>

                <View style={styles.row}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.inputLabel}>Expiry Date</Text>
                    <View style={styles.inputWrapper}>
                      <TextInput
                        style={styles.input}
                        placeholder="MM/YY"
                        value={expiry}
                        onChangeText={setExpiry}
                        maxLength={5}
                      />
                    </View>
                  </View>
                  <View style={{ flex: 1, marginLeft: 8 }}>
                    <Text style={styles.inputLabel}>CVV</Text>
                    <View style={styles.inputWrapper}>
                      <TextInput
                        style={styles.input}
                        placeholder="123"
                        value={cvv}
                        onChangeText={setCvv}
                        keyboardType="numeric"
                        maxLength={4}
                        secureTextEntry
                      />
                    </View>
                  </View>
                </View>
              </>
            )}

            <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
              <Text style={styles.saveButtonText}>{loading ? 'Saving...' : 'Add Payment Method'}</Text>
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
  formContainer: { paddingHorizontal: 24, paddingTop: 8 },
  cardPreview: { backgroundColor: '#3E1F08', borderRadius: 20, padding: 24, marginBottom: 32, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 8 },
  cardNumberPreview: { color: 'white', fontSize: 22, fontWeight: '600', letterSpacing: 2, marginBottom: 24 },
  cardPreviewFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  cardPreviewLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10, textTransform: 'uppercase', marginBottom: 4 },
  cardPreviewValue: { color: 'white', fontSize: 14, fontWeight: '600', textTransform: 'uppercase' },
  inputLabel: { fontSize: 14, fontWeight: '600', color: '#3E1F08', marginBottom: 8 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#E5E0D8', height: 56, marginBottom: 16 },
  input: { flex: 1, fontSize: 16, color: '#1A1A1A', paddingHorizontal: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  saveButton: { backgroundColor: '#3E1F08', height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginTop: 24, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
  saveButtonText: { color: 'white', fontSize: 16, fontWeight: '700' }
});
