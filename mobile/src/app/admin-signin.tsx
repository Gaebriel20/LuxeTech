import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '../lib/supabase';
import { Ionicons } from '@expo/vector-icons';

export default function AdminSignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const handleSignIn = async () => {
    setAuthError('');
    if (!email || !password) {
      setAuthError('Please enter credentials');
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      
      const { data: profile } = await supabase.from('profiles').select('role').eq('id', data.user.id).single();
      if (profile?.role === 'admin') {
        setAuthError('Admin access is restricted to the Web Dashboard.');
        await supabase.auth.signOut();
      } else {
        router.replace('/(tabs)');
      }
    } catch (error: any) {
      setAuthError(error.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
        <View style={styles.logoContainer}>
          <Text style={styles.brandTitle}>Admin Portal</Text>
        </View>

        {authError ? (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={20} color="#ef4444" />
            <Text style={styles.errorText}>{authError}</Text>
          </View>
        ) : null}

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} placeholder="admin@balaibasics.com" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Password</Text>
          <TextInput style={styles.input} placeholder="Enter password" value={password} onChangeText={setPassword} secureTextEntry />
        </View>

        <TouchableOpacity style={styles.signInBtn} onPress={handleSignIn} disabled={loading}>
          <Text style={styles.signInBtnText}>{loading ? 'Signing in...' : 'Sign In'}</Text>
        </TouchableOpacity>
        
        <View style={{ alignItems: 'center', marginTop: 24 }}>
          <TouchableOpacity onPress={() => router.replace('/user-signin')}>
            <Text style={{ color: '#3E1F08', fontSize: 14 }}>Back to User Login</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  brandTitle: { fontSize: 32, fontWeight: '800', color: '#3E1F08' },
  errorBox: { flexDirection: 'row', backgroundColor: '#fee2e2', padding: 12, borderRadius: 8, marginBottom: 16, alignItems: 'center' },
  errorText: { color: '#ef4444', marginLeft: 8, flex: 1, fontSize: 14 },
  inputContainer: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#3E1F08', marginBottom: 8 },
  input: { backgroundColor: '#fff', height: 56, borderRadius: 12, paddingHorizontal: 16, borderWidth: 1, borderColor: '#E5E0D8', fontSize: 16 },
  signInBtn: { backgroundColor: '#3E1F08', height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginTop: 16 },
  signInBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' }
});
