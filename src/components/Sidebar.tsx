import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Box, BarChart2, Settings, LogOut, Plus, ShoppingCart } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [profile, setProfile] = useState<any>(null);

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

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/signin');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: ShoppingBag, label: 'Products', path: '/products' },
    { icon: ShoppingCart, label: 'Orders', path: '/orders' },
    { icon: BarChart2, label: 'Analytics', path: '/analytics' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div style={{
      width: 280,
      backgroundColor: '#FFFFFF',
      borderRight: '1px solid #E5E7EB',
      display: 'flex',
      flexDirection: 'column',
      padding: '32px 24px',
      flexShrink: 0,
      height: '100vh',
      boxShadow: '4px 0 24px rgba(62, 31, 8, 0.03)',
      position: 'relative',
      zIndex: 50
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40, padding: '0 8px' }}>
        <div style={{ 
          width: 40, height: 40, 
          background: 'linear-gradient(135deg, #3E1F08, #5C2E0F)', 
          borderRadius: 12, 
          display: 'flex', alignItems: 'center', justifyContent: 'center', 
          color: '#FFF', fontSize: 18, fontWeight: 700,
          boxShadow: '0 8px 16px rgba(62, 31, 8, 0.2)'
        }}>BB</div>
        <span style={{ fontSize: 22, fontWeight: 800, color: '#111827', letterSpacing: '-0.5px' }}>Balai Basics</span>
      </div>

      <div style={{ 
        display: 'flex', alignItems: 'center', gap: 14, marginBottom: 40, 
        padding: '12px', background: '#FBF6F0', borderRadius: 16, border: '1px solid #F5E0C0'
      }}>
        <img
          src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || 'Admin')}&background=3E1F08&color=fff`}
          alt="Admin"
          style={{ width: 44, height: 44, borderRadius: 12, objectFit: 'cover' }}
        />
        <div>
          <h4 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 2 }}>{profile?.full_name || 'Administrator'}</h4>
          <p style={{ fontSize: 12, color: '#3E1F08', fontWeight: 500 }}>Admin Panel</p>
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                borderRadius: 14, fontSize: 15, fontWeight: isActive ? 600 : 500,
                color: isActive ? '#3E1F08' : '#6B7280',
                backgroundColor: isActive ? '#F5E0C0' : 'transparent',
                transition: 'all 0.2s ease',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                if (!isActive) { e.currentTarget.style.backgroundColor = '#F9FAFB'; e.currentTarget.style.color = '#111827'; }
              }}
              onMouseLeave={(e) => {
                if (!isActive) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#6B7280'; }
              }}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        {location.pathname.startsWith('/products') && (
          <NavLink 
            to="/products/new" 
            style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
              borderRadius: 14, fontSize: 15, fontWeight: 600,
              color: '#FFF', background: 'linear-gradient(135deg, #3E1F08, #5C2E0F)',
              marginTop: 16, textDecoration: 'none',
              boxShadow: '0 8px 16px rgba(62, 31, 8, 0.2)'
            }}
          >
            <Plus size={20} />
            <span>New Product</span>
          </NavLink>
        )}
      </nav>

      <div style={{ marginTop: 'auto', paddingTop: 24, borderTop: '1px solid #E5E7EB' }}>
        <button 
          onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', width: '100%',
            borderRadius: 14, fontSize: 15, fontWeight: 500, color: '#6B7280',
            background: 'transparent', cursor: 'pointer', transition: 'all 0.2s ease',
            border: 'none', outline: 'none'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#FEF2F2'; e.currentTarget.style.color = '#DC2626'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#6B7280'; }}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
