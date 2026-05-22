import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { supabase } from '../lib/supabase';

const { width } = Dimensions.get('window');

export default function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.07, duration: 1800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const handleSignIn = async () => {
    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      alert(error.message);
      setLoading(false);
    } else {
      router.replace('/(tabs)');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0A1F13" />
      <LinearGradient colors={['#0A1F13', '#0F3320', '#1A5C36']} style={styles.background}>
        {/* Decorative circles */}
        <View style={styles.decorCircle1} />
        <View style={styles.decorCircle2} />

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Back button */}
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <View style={styles.backBtnCircle}>
                <Ionicons name="arrow-back" size={20} color="#fff" />
              </View>
            </TouchableOpacity>

            <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
              {/* Logo & heading */}
              <View style={styles.header}>
                <Animated.View style={[styles.logoOrbWrapper, { transform: [{ scale: pulseAnim }] }]}>
                  <LinearGradient colors={['#2ECC71', '#1A8A4A', '#0A5C2E']} style={styles.logoOrb}>
                    <Text style={styles.logoLetters}>LT</Text>
                  </LinearGradient>
                  <View style={styles.orbGlowRing} />
                </Animated.View>

                <Text style={styles.brandName}>LuxeTech</Text>
                <Text style={styles.title}>Welcome back</Text>
                <Text style={styles.subtitle}>Sign in to continue your premium experience</Text>
              </View>

              {/* Form card */}
              <View style={styles.formCard}>
                {/* Email */}
                <View style={[styles.inputWrapper, focusedField === 'email' && styles.inputWrapperFocused]}>
                  <Ionicons
                    name="mail-outline"
                    size={18}
                    color={focusedField === 'email' ? '#2ECC71' : 'rgba(255,255,255,0.4)'}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Email address"
                    placeholderTextColor="rgba(255,255,255,0.3)"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>

                {/* Password */}
                <View style={[styles.inputWrapper, focusedField === 'password' && styles.inputWrapperFocused]}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={18}
                    color={focusedField === 'password' ? '#2ECC71' : 'rgba(255,255,255,0.4)'}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="rgba(255,255,255,0.3)"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                    <Ionicons
                      name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color="rgba(255,255,255,0.4)"
                    />
                  </TouchableOpacity>
                </View>

                {/* Forgot password */}
                <TouchableOpacity
                  style={styles.forgotRow}
                  onPress={() => alert('Password reset email sent!')}
                >
                  <Text style={styles.forgotText}>Forgot Password?</Text>
                </TouchableOpacity>

                {/* Sign In Button */}
                <TouchableOpacity onPress={handleSignIn} disabled={loading} activeOpacity={0.85}>
                  <LinearGradient
                    colors={['#2ECC71', '#1A8A4A']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.signInBtn, loading && { opacity: 0.7 }]}
                  >
                    {loading ? (
                      <Text style={styles.signInBtnText}>Signing In...</Text>
                    ) : (
                      <View style={styles.signInBtnInner}>
                        <Text style={styles.signInBtnText}>Sign In</Text>
                        <Ionicons name="arrow-forward" size={18} color="#fff" />
                      </View>
                    )}
                  </LinearGradient>
                </TouchableOpacity>

                {/* Divider */}
                <View style={styles.dividerRow}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>or</Text>
                  <View style={styles.dividerLine} />
                </View>

                {/* Trust badges */}
                <View style={styles.badgesRow}>
                  {[
                    { icon: 'shield-checkmark-outline', label: 'Secure Login' },
                    { icon: 'lock-closed-outline', label: 'Encrypted' },
                  ].map((b, i) => (
                    <View key={i} style={styles.badge}>
                      <Ionicons name={b.icon as any} size={14} color="#2ECC71" />
                      <Text style={styles.badgeText}>{b.label}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Footer */}
              <View style={styles.footer}>
                <Text style={styles.footerText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/signup')}>
                  <Text style={styles.signUpLink}>Create account</Text>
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
  safeArea: { flex: 1, backgroundColor: '#0A1F13' },
  background: { flex: 1 },

  decorCircle1: {
    position: 'absolute', width: width, height: width, borderRadius: width / 2,
    backgroundColor: 'rgba(46,204,113,0.06)', top: -width * 0.4, right: -width * 0.3,
  },
  decorCircle2: {
    position: 'absolute', width: width * 0.7, height: width * 0.7, borderRadius: width * 0.35,
    backgroundColor: 'rgba(46,204,113,0.04)', bottom: 60, left: -width * 0.2,
  },

  scrollContent: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 40, flexGrow: 1, justifyContent: 'center' },

  backBtn: { marginBottom: 24 },
  backBtnCircle: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)',
  },

  header: { alignItems: 'center', marginBottom: 32 },
  logoOrbWrapper: { position: 'relative', marginBottom: 16 },
  logoOrb: {
    width: 80, height: 80, borderRadius: 40,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#2ECC71', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45, shadowRadius: 16, elevation: 14,
  },
  logoLetters: { color: '#fff', fontSize: 28, fontWeight: '800', letterSpacing: 1 },
  orbGlowRing: {
    position: 'absolute', top: -5, left: -5, right: -5, bottom: -5,
    borderRadius: 45, borderWidth: 1.5, borderColor: 'rgba(46,204,113,0.3)',
  },
  brandName: { fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.55)', textAlign: 'center' },

  formCard: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 28, padding: 24,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 24,
  },

  inputWrapper: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 14, height: 52, paddingHorizontal: 14,
    marginBottom: 14,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
  },
  inputWrapperFocused: {
    borderColor: 'rgba(46,204,113,0.5)',
    backgroundColor: 'rgba(46,204,113,0.06)',
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, color: '#fff', height: '100%' },
  eyeBtn: { padding: 4, marginLeft: 8 },

  forgotRow: { alignSelf: 'flex-end', marginBottom: 24 },
  forgotText: { fontSize: 13, fontWeight: '600', color: '#2ECC71' },

  signInBtn: {
    height: 54, borderRadius: 27,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#2ECC71', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35, shadowRadius: 12, elevation: 8,
  },
  signInBtnInner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  signInBtnText: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },

  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20, gap: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
  dividerText: { fontSize: 13, color: 'rgba(255,255,255,0.35)' },

  badgesRow: { flexDirection: 'row', justifyContent: 'center', gap: 16 },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(46,204,113,0.1)',
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    borderWidth: 1, borderColor: 'rgba(46,204,113,0.2)',
  },
  badgeText: { fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: '500' },

  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText: { fontSize: 14, color: 'rgba(255,255,255,0.5)' },
  signUpLink: { fontSize: 14, fontWeight: '700', color: '#2ECC71' },
});
