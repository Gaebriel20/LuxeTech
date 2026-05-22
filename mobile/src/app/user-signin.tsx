import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { supabase } from '../lib/supabase';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

export default function UserSignIn() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    if (!email || !password) { setError('Please fill in all fields'); return; }
    
    setLoading(true);
    setError(null);
    
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    if (signInError) {
      setError(signInError.message);
    } else {
      router.replace('/(tabs)');
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      {/* Background Shapes */}
      <LinearGradient colors={['#3E1F08', '#5C2E0F']} style={styles.shape1} />
      <LinearGradient colors={['#C8834A', '#3E1F08']} style={styles.shape2} />

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView 
          style={{ flex: 1 }} 
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.content}>
            
            <BlurView intensity={80} tint="light" style={styles.glassCard}>
              <View style={styles.header}>
                <LinearGradient colors={['#3E1F08', '#5C2E0F']} style={styles.logoContainer}>
                  <Text style={styles.logoText}>BB</Text>
                </LinearGradient>
                <Text style={styles.title}>Welcome Back</Text>
                <Text style={styles.subtitle}>Sign in to continue to Balai Basics</Text>
              </View>

              {error && (
                <View style={styles.errorContainer}>
                  <Ionicons name="alert-circle" size={20} color="#DC3545" />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              )}

              <View style={styles.formContainer}>
                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Email Address</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="mail-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="your@email.com"
                      placeholderTextColor="#9CA3AF"
                      value={email}
                      onChangeText={setEmail}
                      autoCapitalize="none"
                      keyboardType="email-address"
                    />
                  </View>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Password</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="••••••••"
                      placeholderTextColor="#9CA3AF"
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry={!showPassword}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                      <Ionicons name={showPassword ? "eye-outline" : "eye-off-outline"} size={20} color="#9CA3AF" />
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity 
                  activeOpacity={0.8}
                  style={styles.signInButtonContainer} 
                  onPress={handleSignIn} 
                  disabled={loading}
                >
                  <LinearGradient colors={['#3E1F08', '#5C2E0F']} style={styles.signInButton}>
                    {loading ? (
                      <ActivityIndicator color="#F5E0C0" />
                    ) : (
                      <Text style={styles.signInButtonText}>Sign In</Text>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </View>

              <View style={styles.footer}>
                <Text style={styles.footerText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/signup')}>
                  <Text style={styles.footerLink}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </BlurView>

          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  shape1: { position: 'absolute', top: -100, right: -50, width: 300, height: 300, borderRadius: 150, opacity: 0.15 },
  shape2: { position: 'absolute', bottom: -150, left: -100, width: 400, height: 400, borderRadius: 200, opacity: 0.15 },
  content: { flex: 1, padding: 24, justifyContent: 'center' },
  glassCard: { borderRadius: 32, padding: 32, backgroundColor: 'rgba(255, 255, 255, 0.9)', overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.5)' },
  header: { alignItems: 'center', marginBottom: 32 },
  logoContainer: { width: 64, height: 64, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 16, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 16, elevation: 5 },
  logoText: { fontSize: 24, fontWeight: '700', color: '#F5E0C0' },
  title: { fontSize: 26, fontWeight: '700', color: '#1A1A1A', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#6B7280' },
  errorContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEF2F2', padding: 12, borderRadius: 12, marginBottom: 20, borderLeftWidth: 4, borderLeftColor: '#EF4444' },
  errorText: { color: '#B91C1C', marginLeft: 8, fontSize: 13, flex: 1, fontWeight: '500' },
  formContainer: { width: '100%' },
  inputContainer: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 8 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.9)', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 16, height: 52 },
  inputIcon: { marginLeft: 16, marginRight: 12 },
  input: { flex: 1, fontSize: 15, color: '#1A1A1A', height: '100%' },
  eyeIcon: { paddingHorizontal: 16 },
  signInButtonContainer: { marginTop: 12, borderRadius: 16, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.25, shadowRadius: 16, elevation: 5 },
  signInButton: { height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  signInButtonText: { color: '#F5E0C0', fontSize: 16, fontWeight: '600' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontSize: 14, color: '#6B7280' },
  footerLink: { fontSize: 14, fontWeight: '700', color: '#3E1F08' },
});
