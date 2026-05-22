import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView, Animated, StatusBar, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { supabase } from '../lib/supabase';

const { width } = Dimensions.get('window');

export default function SignUpScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleSignUp = async () => {
    if (!email || !password || !fullName) { alert('Please fill in all required fields'); return; }
    if (!agreedToTerms) { alert('Please agree to the Terms of Service and Privacy Policy'); return; }
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: fullName, street_address: streetAddress, city, zip_code: zipCode } },
    });
    if (error) { alert(error.message); setLoading(false); }
    else { alert('Success! Check your email to confirm your account, then sign in.'); router.back(); }
  };

  const Field = ({ id, icon, placeholder, value, onChangeText, keyboardType = 'default', autoCapitalize = 'none', secureEntry = false, rightElement }: any) => (
    <View style={[styles.inputWrapper, focusedField === id && styles.inputWrapperFocused]}>
      <Ionicons name={icon} size={18} color={focusedField === id ? '#C8834A' : 'rgba(255,255,255,0.4)'} style={styles.inputIcon} />
      <TextInput
        style={styles.input} placeholder={placeholder} placeholderTextColor="rgba(255,255,255,0.3)"
        value={value} onChangeText={onChangeText} keyboardType={keyboardType}
        autoCapitalize={autoCapitalize} secureTextEntry={secureEntry}
        onFocus={() => setFocusedField(id)} onBlur={() => setFocusedField(null)}
      />
      {rightElement}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1E0F05" />
      <LinearGradient colors={['#1E0F05', '#3E1F08', '#6B3A1F']} style={styles.background}>
        <View style={styles.decorCircle1} />
        <View style={styles.decorCircle2} />

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <View style={styles.backBtnCircle}>
                <Ionicons name="arrow-back" size={20} color="#fff" />
              </View>
            </TouchableOpacity>

            <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
              <View style={styles.header}>
                <View style={styles.logoMini}>
                  <Text style={styles.logoMiniText}>BB</Text>
                </View>
                <Text style={styles.title}>Create Account</Text>
                <Text style={styles.subtitle}>Join Balai Basics and start furnishing your home</Text>
              </View>

              <View style={styles.formCard}>
                <Text style={styles.sectionLabel}>PERSONAL INFO</Text>
                <Field id="name" icon="person-outline" placeholder="Full Name" value={fullName} onChangeText={setFullName} autoCapitalize="words" />
                <Field id="email" icon="mail-outline" placeholder="Email Address" value={email} onChangeText={setEmail} keyboardType="email-address" />
                <Field id="password" icon="lock-closed-outline" placeholder="Password" value={password} onChangeText={setPassword} secureEntry={!showPassword}
                  rightElement={
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                      <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color="rgba(255,255,255,0.4)" />
                    </TouchableOpacity>
                  }
                />

                <View style={styles.dividerRow}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>ADDRESS</Text>
                  <View style={styles.dividerLine} />
                </View>

                <Field id="street" icon="home-outline" placeholder="Street Address" value={streetAddress} onChangeText={setStreetAddress} autoCapitalize="words" />

                <View style={styles.rowFields}>
                  <View style={[styles.inputWrapper, focusedField === 'city' && styles.inputWrapperFocused, { flex: 1, marginRight: 8 }]}>
                    <Ionicons name="business-outline" size={16} color={focusedField === 'city' ? '#C8834A' : 'rgba(255,255,255,0.4)'} style={styles.inputIcon} />
                    <TextInput style={styles.input} placeholder="City" placeholderTextColor="rgba(255,255,255,0.3)" value={city} onChangeText={setCity} autoCapitalize="words" onFocus={() => setFocusedField('city')} onBlur={() => setFocusedField(null)} />
                  </View>
                  <View style={[styles.inputWrapper, focusedField === 'zip' && styles.inputWrapperFocused, { width: 100 }]}>
                    <TextInput style={[styles.input, { textAlign: 'center' }]} placeholder="ZIP" placeholderTextColor="rgba(255,255,255,0.3)" value={zipCode} onChangeText={setZipCode} keyboardType="numeric" onFocus={() => setFocusedField('zip')} onBlur={() => setFocusedField(null)} />
                  </View>
                </View>

                <TouchableOpacity style={styles.termsRow} onPress={() => setAgreedToTerms(!agreedToTerms)} activeOpacity={0.7}>
                  <View style={[styles.checkbox, agreedToTerms && styles.checkboxChecked]}>
                    {agreedToTerms && <Ionicons name="checkmark" size={13} color="white" />}
                  </View>
                  <Text style={styles.termsText}>
                    I agree to the <Text style={styles.termsLink}>Terms of Service</Text> and <Text style={styles.termsLink}>Privacy Policy</Text>
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleSignUp} disabled={loading} activeOpacity={0.85}>
                  <LinearGradient colors={['#C8834A', '#8B5226']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[styles.createBtn, loading && { opacity: 0.7 }]}>
                    {loading ? <Text style={styles.createBtnText}>Creating Account...</Text> : (
                      <View style={styles.createBtnInner}>
                        <Text style={styles.createBtnText}>Create Account</Text>
                        <Ionicons name="arrow-forward" size={18} color="#fff" />
                      </View>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </View>

              <View style={styles.footer}>
                <Text style={styles.footerText}>Already have an account? </Text>
                <TouchableOpacity onPress={() => router.back()}>
                  <Text style={styles.signInLink}>Sign In</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#1E0F05' },
  background: { flex: 1 },
  decorCircle1: { position: 'absolute', width: width, height: width, borderRadius: width / 2, backgroundColor: 'rgba(200,131,74,0.06)', top: -width * 0.4, right: -width * 0.3 },
  decorCircle2: { position: 'absolute', width: width * 0.6, height: width * 0.6, borderRadius: width * 0.3, backgroundColor: 'rgba(200,131,74,0.04)', bottom: 80, left: -width * 0.2 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 40 },
  backBtn: { marginBottom: 24 },
  backBtnCircle: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  header: { alignItems: 'center', marginBottom: 28 },
  logoMini: { width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(200,131,74,0.2)', borderWidth: 1.5, borderColor: 'rgba(200,131,74,0.4)', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  logoMiniText: { color: '#C8834A', fontSize: 18, fontWeight: '800' },
  title: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.55)', textAlign: 'center', lineHeight: 20 },
  formCard: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 28, padding: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginBottom: 24 },
  sectionLabel: { fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.35)', letterSpacing: 1.5, marginBottom: 14 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 14, height: 52, paddingHorizontal: 14, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  inputWrapperFocused: { borderColor: 'rgba(200,131,74,0.5)', backgroundColor: 'rgba(200,131,74,0.06)' },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, color: '#fff', height: '100%' },
  eyeBtn: { padding: 4, marginLeft: 8 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 16, gap: 10 },
  dividerLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
  dividerText: { fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.35)', letterSpacing: 1.5 },
  rowFields: { flexDirection: 'row' },
  termsRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 8, marginBottom: 20, gap: 12 },
  checkbox: { width: 22, height: 22, borderRadius: 8, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 },
  checkboxChecked: { backgroundColor: '#C8834A', borderColor: '#C8834A' },
  termsText: { flex: 1, fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 20 },
  termsLink: { fontWeight: '700', color: '#C8834A' },
  createBtn: { height: 54, borderRadius: 27, justifyContent: 'center', alignItems: 'center', shadowColor: '#C8834A', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 8 },
  createBtnInner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  createBtnText: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText: { fontSize: 14, color: 'rgba(255,255,255,0.5)' },
  signInLink: { fontSize: 14, fontWeight: '700', color: '#C8834A' },
});
