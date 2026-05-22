import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  TextInput, ScrollView, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function PersonalInformation() {
  const router = useRouter();
  const [fullName, setFullName] = useState('Elena Rodriguez');
  const [email, setEmail] = useState('elena.rodriguez@example.com');
  const [phone, setPhone] = useState('+1 (555) 019-2834');
  const [dob, setDob] = useState('08/15/1992');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Personal Information</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face' }}
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.cameraBtn}>
            <Ionicons name="camera" size={16} color="white" />
          </TouchableOpacity>
        </View>

        {/* Fields */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Full Name</Text>
          <View style={styles.inputRow}>
            <Ionicons name="person-outline" size={18} color="#9CA3AF" style={styles.fieldIcon} />
            <TextInput
              style={styles.input}
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputRow}>
            <Ionicons name="mail-outline" size={18} color="#9CA3AF" style={styles.fieldIcon} />
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Phone Number</Text>
          <View style={styles.inputRow}>
            <Ionicons name="call-outline" size={18} color="#9CA3AF" style={styles.fieldIcon} />
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Date of Birth</Text>
          <View style={styles.inputRow}>
            <Ionicons name="calendar-outline" size={18} color="#9CA3AF" style={styles.fieldIcon} />
            <TextInput
              style={styles.input}
              value={dob}
              onChangeText={setDob}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.saveBtn}>
          <Ionicons name="save-outline" size={18} color="white" />
          <Text style={styles.saveBtnText}>Save Changes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
          <Text style={styles.cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 14, backgroundColor: 'white',
    borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#111827' },
  content: { padding: 24, paddingBottom: 48 },
  avatarContainer: { alignItems: 'center', marginBottom: 36, position: 'relative' },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#E5E7EB' },
  cameraBtn: {
    position: 'absolute', bottom: 0, right: '35%',
    backgroundColor: '#0A2B1D', borderRadius: 16, width: 30, height: 30,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: 'white',
  },
  fieldGroup: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '500', color: '#374151', marginBottom: 8 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'white', borderRadius: 12, height: 52,
    paddingHorizontal: 16, borderWidth: 1, borderColor: '#E5E7EB',
  },
  fieldIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, color: '#111827' },
  saveBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, backgroundColor: '#0A2B1D', height: 54, borderRadius: 30,
    marginTop: 24,
  },
  saveBtnText: { color: 'white', fontSize: 16, fontWeight: '700' },
  cancelBtn: {
    height: 54, borderRadius: 30, borderWidth: 1.5, borderColor: '#E5E7EB',
    justifyContent: 'center', alignItems: 'center', marginTop: 12, backgroundColor: 'white',
  },
  cancelBtnText: { fontSize: 16, fontWeight: '600', color: '#374151' },
});
