import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, ActivityIndicator, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { supabase } from '../../lib/supabase';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data, error } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchProfile();
    }, [])
  );

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.replace('/user-signin');
  };

  const menuGroups = [
    {
      title: 'Account',
      items: [
        { icon: 'person-outline', title: 'Personal Information', route: '/profile/personal-info', color: '#3E1F08' },
        { icon: 'location-outline', title: 'My Addresses', route: '/profile/my-addresses', color: '#3E1F08' },
        { icon: 'card-outline', title: 'Payment Methods', route: '/profile/payment-methods', color: '#3E1F08' },
      ]
    },
    {
      title: 'Shopping',
      items: [
        { icon: 'heart-outline', title: 'My Favorites', route: '/favorites', color: '#DC2626' },
        { icon: 'cube-outline', title: 'Order Status', route: '/profile/order-status', color: '#3E1F08' },
      ]
    }
  ];

  if (loading) {
    return <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}><ActivityIndicator size="large" color="#3E1F08" /></SafeAreaView>;
  }

  return (
    <View style={styles.container}>
      {/* Background Shapes */}
      <LinearGradient colors={['#3E1F08', '#5C2E0F']} style={styles.shape1} />
      <LinearGradient colors={['#C8834A', '#3E1F08']} style={styles.shape2} />

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          
          {/* Profile Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Profile</Text>
            
            <View style={styles.profileCard}>
              <View style={styles.avatarContainer}>
                <Image 
                  source={{ uri: profile?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || 'User')}&background=3E1F08&color=fff&size=120` }}
                  style={styles.avatar} 
                />
                <TouchableOpacity style={styles.editAvatarBtn} onPress={() => router.push('/profile/personal-info')}>
                  <Ionicons name="camera" size={16} color="#FFF" />
                </TouchableOpacity>
              </View>
              
              <Text style={styles.name}>{profile?.full_name || 'Welcome back!'}</Text>
              <Text style={styles.email}>{profile?.email || 'Update your profile information'}</Text>
            </View>
          </View>

          {/* Menu Groups */}
          <View style={styles.menuWrapper}>
            {menuGroups.map((group, groupIndex) => (
              <View key={groupIndex} style={styles.menuGroup}>
                <Text style={styles.groupTitle}>{group.title}</Text>
                <View style={styles.menuContainer}>
                  {group.items.map((item, index) => (
                    <TouchableOpacity 
                      key={index} 
                      style={[styles.menuItem, index === group.items.length - 1 && { borderBottomWidth: 0 }]}
                      onPress={() => router.push(item.route as any)}
                    >
                      <View style={[styles.menuIconContainer, { backgroundColor: `${item.color}15` }]}>
                        <Ionicons name={item.icon as any} size={20} color={item.color} />
                      </View>
                      <Text style={styles.menuTitle}>{item.title}</Text>
                      <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
            <Ionicons name="log-out-outline" size={22} color="#DC2626" />
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6F0' },
  shape1: { position: 'absolute', top: -100, right: -50, width: 300, height: 300, borderRadius: 150, opacity: 0.1 },
  shape2: { position: 'absolute', top: 150, left: -100, width: 250, height: 250, borderRadius: 125, opacity: 0.08 },
  header: { padding: 24, paddingTop: 16 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#1A1A1A', marginBottom: 24, letterSpacing: -0.5 },
  profileCard: { 
    alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.85)', 
    padding: 32, borderRadius: 32, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.5)',
    shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.08, shadowRadius: 24, elevation: 5 
  },
  avatarContainer: { position: 'relative', marginBottom: 16 },
  avatar: { width: 96, height: 96, borderRadius: 48, borderWidth: 4, borderColor: '#FFF' },
  editAvatarBtn: { 
    position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: 16, 
    backgroundColor: '#3E1F08', justifyContent: 'center', alignItems: 'center',
    borderWidth: 3, borderColor: '#FFF'
  },
  name: { fontSize: 22, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  email: { fontSize: 14, color: '#6B7280' },
  menuWrapper: { paddingHorizontal: 24 },
  menuGroup: { marginBottom: 24 },
  groupTitle: { fontSize: 13, fontWeight: '600', color: '#6B7280', textTransform: 'uppercase', letterSpacing: 1, marginLeft: 12, marginBottom: 12 },
  menuContainer: { 
    backgroundColor: 'rgba(255, 255, 255, 0.85)', borderRadius: 24, 
    borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.5)', overflow: 'hidden',
    shadowColor: '#3E1F08', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.04, shadowRadius: 16, elevation: 2 
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  menuIconContainer: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  menuTitle: { flex: 1, fontSize: 16, fontWeight: '500', color: '#1A1A1A' },
  logoutButton: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FEF2F2', 
    marginHorizontal: 24, padding: 18, borderRadius: 20, gap: 8, 
    borderWidth: 1, borderColor: '#FEE2E2', marginTop: 8
  },
  logoutText: { fontSize: 16, fontWeight: '700', color: '#DC2626' },
});
