import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function AccessSelectionScreen() {
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const cardSlide = useRef(new Animated.Value(60)).current;
  const cardFade = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 700, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(cardFade, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(cardSlide, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 1800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1E0F05" />
      <LinearGradient
        colors={['#1E0F05', '#3E1F08', '#6B3A1F']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.background}
      >
        <View style={styles.decorCircle1} />
        <View style={styles.decorCircle2} />
        <View style={styles.decorCircle3} />

        {/* Hero Section */}
        <Animated.View
          style={[styles.heroSection, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
        >
          <Animated.View style={[styles.logoOrbWrapper, { transform: [{ scale: pulseAnim }] }]}>
            <LinearGradient colors={['#C8834A', '#8B5226', '#5C3010']} style={styles.logoOrb}>
              <Text style={styles.logoLetters}>BB</Text>
            </LinearGradient>
            <View style={styles.orbGlowRing} />
          </Animated.View>

          <Text style={styles.brandName}>Balai Basics</Text>
          <Text style={styles.tagline}>Quality Furniture, Crafted for Life</Text>
        </Animated.View>

        {/* Welcome Copy */}
        <Animated.View
          style={[styles.welcomeSection, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
        >
          <Text style={styles.welcomeTitle}>Welcome</Text>
          <Text style={styles.welcomeSubtitle}>
            Discover beautifully crafted furniture — designed for every home.
          </Text>
        </Animated.View>

        {/* CTA Card */}
        <Animated.View
          style={[styles.cardWrapper, { opacity: cardFade, transform: [{ translateY: cardSlide }] }]}
        >
          <TouchableOpacity
            style={styles.ctaCard}
            onPress={() => router.push('/user-signin')}
            activeOpacity={0.88}
          >
            <LinearGradient colors={['#ffffff', '#FDF5EC']} style={styles.ctaCardInner}>
              <View style={styles.ctaLeft}>
                <View style={styles.ctaIconBadge}>
                  <Ionicons name="storefront-outline" size={26} color="#3E1F08" />
                </View>
                <View style={styles.ctaText}>
                  <Text style={styles.ctaTitle}>Browse Furniture</Text>
                  <Text style={styles.ctaDesc}>Explore our curated collections</Text>
                </View>
              </View>
              <View style={styles.ctaArrow}>
                <Ionicons name="arrow-forward" size={20} color="#3E1F08" />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.linksRow}>
            <Text style={styles.linkLabel}>New here?</Text>
            <TouchableOpacity onPress={() => router.push('/signup')}>
              <Text style={styles.linkAction}>Create an account</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Feature Pills */}
        <Animated.View style={[styles.pillsRow, { opacity: cardFade }]}>
          {[
            { icon: 'shield-checkmark-outline', label: 'Secure' },
            { icon: 'cube-outline', label: 'Free Delivery' },
            { icon: 'star-outline', label: 'Handcrafted' },
          ].map((item, i) => (
            <View key={i} style={styles.pill}>
              <Ionicons name={item.icon as any} size={14} color="#D4A574" />
              <Text style={styles.pillText}>{item.label}</Text>
            </View>
          ))}
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#1E0F05' },
  background: { flex: 1, paddingHorizontal: 28, paddingVertical: 20, justifyContent: 'center', overflow: 'hidden' },

  decorCircle1: {
    position: 'absolute', width: width * 0.9, height: width * 0.9, borderRadius: width * 0.45,
    backgroundColor: 'rgba(200,131,74,0.07)', top: -width * 0.35, right: -width * 0.3,
  },
  decorCircle2: {
    position: 'absolute', width: width * 0.6, height: width * 0.6, borderRadius: width * 0.3,
    backgroundColor: 'rgba(200,131,74,0.05)', bottom: height * 0.12, left: -width * 0.2,
  },
  decorCircle3: {
    position: 'absolute', width: 120, height: 120, borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.03)', bottom: 40, right: 20,
  },

  heroSection: { alignItems: 'center', marginBottom: 36 },
  logoOrbWrapper: { position: 'relative', marginBottom: 20 },
  logoOrb: {
    width: 88, height: 88, borderRadius: 44, justifyContent: 'center', alignItems: 'center',
    shadowColor: '#C8834A', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 16,
  },
  logoLetters: { color: '#fff', fontSize: 28, fontWeight: '800', letterSpacing: 1 },
  orbGlowRing: {
    position: 'absolute', top: -6, left: -6, right: -6, bottom: -6,
    borderRadius: 50, borderWidth: 1.5, borderColor: 'rgba(200,131,74,0.35)',
  },
  brandName: { fontSize: 30, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.5, marginBottom: 6 },
  tagline: { fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.8, textTransform: 'uppercase' },

  welcomeSection: { alignItems: 'center', marginBottom: 40, paddingHorizontal: 8 },
  welcomeTitle: { fontSize: 38, fontWeight: '700', color: '#FFFFFF', marginBottom: 10 },
  welcomeSubtitle: { fontSize: 15, color: 'rgba(255,255,255,0.6)', textAlign: 'center', lineHeight: 22 },

  cardWrapper: { marginBottom: 28 },
  ctaCard: { borderRadius: 22, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.25, shadowRadius: 20, elevation: 12 },
  ctaCardInner: { flexDirection: 'row', alignItems: 'center', paddingVertical: 22, paddingHorizontal: 22, justifyContent: 'space-between' },
  ctaLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  ctaIconBadge: { width: 52, height: 52, borderRadius: 16, backgroundColor: '#F5E0C0', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  ctaText: { flex: 1 },
  ctaTitle: { fontSize: 17, fontWeight: '700', color: '#3E1F08', marginBottom: 3 },
  ctaDesc: { fontSize: 13, color: '#8B5226' },
  ctaArrow: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F5E0C0', justifyContent: 'center', alignItems: 'center' },

  linksRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20, gap: 6 },
  linkLabel: { fontSize: 14, color: 'rgba(255,255,255,0.55)' },
  linkAction: { fontSize: 14, fontWeight: '700', color: '#C8834A' },

  pillsRow: { flexDirection: 'row', justifyContent: 'center', gap: 12 },
  pill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: 'rgba(255,255,255,0.08)', paddingHorizontal: 12, paddingVertical: 7,
    borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  pillText: { fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: '500' },
});
