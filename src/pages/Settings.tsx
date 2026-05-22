import React, { useState, useEffect } from 'react';
import { Store, User } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Sidebar from '../components/Sidebar';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [profile, setProfile] = useState<any>(null);
  const [currency] = useState('PHP');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        setProfile(data);
      }
    };
    fetchProfile();
  }, []);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const ext = file.name.split('.').pop();
    const fileName = `${profile.id}-${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage.from('avatars').upload(fileName, file);
    if (!uploadError) {
      const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(fileName);
      await supabase.from('profiles').update({ avatar_url: urlData.publicUrl }).eq('id', profile.id);
      setProfile({ ...profile, avatar_url: urlData.publicUrl });
    }
    setUploading(false);
  };

  const tabs = [
    { key: 'general', label: 'General', icon: Store },
    { key: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <div style={{ padding: 32 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1A1A1A', marginBottom: 32 }}>Settings</h1>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 32, borderBottom: '1px solid #E5E7EB', paddingBottom: 0 }}>
            {tabs.map(tab => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                style={{
                  padding: '12px 24px', fontSize: 14, fontWeight: 500, cursor: 'pointer', border: 'none', background: 'none',
                  color: activeTab === tab.key ? '#3E1F08' : '#6B7280',
                  borderBottom: activeTab === tab.key ? '2px solid #3E1F08' : '2px solid transparent',
                  display: 'flex', alignItems: 'center', gap: 8,
                }}
              ><tab.icon size={18} /> {tab.label}</button>
            ))}
          </div>

          {/* General Tab */}
          {activeTab === 'general' && (
            <div style={{ background: 'white', borderRadius: 12, padding: 32, border: '1px solid #E5E7EB', maxWidth: 600 }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Store Settings</h2>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>Store Name</label>
                <input type="text" value="Balai Basics" readOnly
                  style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, background: '#F9FAFB', color: '#6B7280' }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>Currency</label>
                <input type="text" value="₱ PHP (Philippine Peso)" readOnly
                  style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, background: '#F9FAFB', color: '#6B7280' }} />
              </div>
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div style={{ background: 'white', borderRadius: 12, padding: 32, border: '1px solid #E5E7EB', maxWidth: 600 }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Admin Profile</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
                <div style={{ position: 'relative' }}>
                  <img
                    src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || 'Admin')}&background=3E1F08&color=fff&size=80`}
                    alt="Avatar" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '3px solid #F5E0C0' }} />
                  <label style={{
                    position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: '50%',
                    background: '#3E1F08', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: '2px solid white',
                  }}>
                    <User size={14} color="white" />
                    <input type="file" accept="image/*" onChange={handleAvatarUpload} style={{ display: 'none' }} />
                  </label>
                </div>
                <div>
                  <p style={{ fontSize: 18, fontWeight: 600 }}>{profile?.full_name || 'Admin'}</p>
                  <p style={{ fontSize: 14, color: '#6B7280' }}>Administrator</p>
                  {uploading && <p style={{ fontSize: 12, color: '#3E1F08', marginTop: 4 }}>Uploading...</p>}
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>Full Name</label>
                <input type="text" value={profile?.full_name || ''} readOnly disabled
                  style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, background: '#F9FAFB', color: '#6B7280' }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>Role</label>
                <input type="text" value={profile?.role || 'admin'} readOnly disabled
                  style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, background: '#F9FAFB', color: '#6B7280' }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
