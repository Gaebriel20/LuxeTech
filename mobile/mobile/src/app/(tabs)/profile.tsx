import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function ProfileTab() {
  const router = useRouter();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace('/');
  };

  const menuItems = [
    { icon: 'person-outline', title: 'Personal Information', route: '/profile/personal-info' },
    { icon: 'location-outline', title: 'My Addresses', route: '/profile/my-addresses' },
    { icon: 'time-outline', title: 'Order History', route: '/profile/order-history' },
    { icon: 'card-outline', title: 'Payment Methods', route: '/profile/payment-methods' },
    { icon: 'heart-outline', title: 'Wishlist', route: null },
    { icon: 'notifications-outline', title: 'Notification Settings', route: null },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>BB</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop' }} style={styles.avatar} />
            <View style={styles.onlineDot} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>John Doe</Text>
            <Text style={styles.email}>john.doe@example.com</Text>
            <View style={styles.memberBadge}>
              <Ionicons name="star" size={11} color="#C8834A" />
              <Text style={styles.memberText}>Premium Member</Text>
            </View>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={[styles.menuItem, index === menuItems.length - 1 && { borderBottomWidth: 0 }]} onPress={() => item.route && router.push(item.route as any)}>
              <View style={styles.menuIconContainer}>
                <Ionicons name={item.icon as any} size={20} color="#3E1F08" />
              </View>
              <Text style={styles.menuText}>{item.title}</Text>
              <Ionicons name="chevron-forward" size={18} color="#C8834A" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Ionicons name="log-out-outline" size={22} color="#ef4444" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24, backgroundColor: '#FBF6F0' },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#3E1F08' },
  headerBadge: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#3E1F08', justifyContent: 'center', alignItems: 'center' },
  headerBadgeText: { color: 'white', fontSize: 13, fontWeight: '800' },
  content: { padding: 24, paddingBottom: 40 },
  profileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 20, borderRadius: 24, marginBottom: 20, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 3 },
  avatarWrapper: { position: 'relative', marginRight: 16 },
  avatar: { width: 72, height: 72, borderRadius: 36, borderWidth: 3, borderColor: '#F5E0C0' },
  onlineDot: { position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, borderRadius: 7, backgroundColor: '#22c55e', borderWidth: 2, borderColor: 'white' },
  profileInfo: { flex: 1 },
  name: { fontSize: 20, fontWeight: '700', color: '#3E1F08', marginBottom: 2 },
  email: { fontSize: 13, color: '#8B5226', marginBottom: 8 },
  memberBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#F5E0C0', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start' },
  memberText: { fontSize: 11, fontWeight: '700', color: '#3E1F08' },
  menuContainer: { backgroundColor: 'white', borderRadius: 24, paddingHorizontal: 20, paddingVertical: 8, marginBottom: 20, shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 2 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#FBF6F0' },
  menuIconContainer: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#F5E0C0', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  menuText: { flex: 1, fontSize: 15, fontWeight: '500', color: '#1A1A1A' },
  signOutButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 20, borderRadius: 24, justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 1 },
  signOutText: { fontSize: 16, fontWeight: '600', color: '#ef4444', marginLeft: 12 },
});
