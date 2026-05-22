import React, { useState, useEffect } from 'react';
import { Calendar, TrendingUp, DollarSign, ShoppingBag, Users, Eye, EyeOff, RefreshCw, X, LayoutDashboard } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, visible: 0, hidden: 0, lowStock: 0 });
  const [recentProducts, setRecentProducts] = useState<any[]>([]);
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewAll, setViewAll] = useState(false);
  const [allProducts, setAllProducts] = useState<any[]>([]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: products } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      if (products) {
        setStats({
          total: products.length,
          visible: products.filter(p => p.is_visible).length,
          hidden: products.filter(p => !p.is_visible).length,
          lowStock: products.filter(p => p.stock < 10).length,
        });
        setRecentProducts(products.slice(0, 5));
        setAllProducts(products);
      }
      const { data: logs } = await supabase.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(10);
      if (logs) setActivityLogs(logs);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const toggleVisibility = async (id: string, currentlyVisible: boolean) => {
    await supabase.from('products').update({ is_visible: !currentlyVisible }).eq('id', id);
    fetchData();
  };

  const statCards = [
    { label: 'Total Products', value: stats.total, icon: ShoppingBag, color: '#3E1F08', bg: '#F5E0C0' },
    { label: 'Visible', value: stats.visible, icon: Eye, color: '#198754', bg: '#E1F4E5' },
    { label: 'Hidden', value: stats.hidden, icon: EyeOff, color: '#DC3545', bg: '#F8D7DA' },
    { label: 'Low Stock', value: stats.lowStock, icon: TrendingUp, color: '#856404', bg: '#FFF3CD' },
  ];

  if (viewAll) {
    return (
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <div style={{ padding: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A1A' }}>All Products</h2>
              <button onClick={() => setViewAll(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={24} /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
              {allProducts.map(p => (
                <div key={p.id} style={{ background: 'white', borderRadius: 12, padding: 16, border: '1px solid #E5E7EB' }}>
                  {p.image_url && <img src={p.image_url} alt={p.name} style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 8, marginBottom: 12 }} />}
                  <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{p.name}</h3>
                  <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 8 }}>₱{Number(p.price).toFixed(2)}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12, color: p.is_visible ? '#198754' : '#DC3545', fontWeight: 600 }}>
                      {p.is_visible ? 'Visible' : 'Hidden'}
                    </span>
                    <button
                      onClick={() => toggleVisibility(p.id, p.is_visible)}
                      style={{
                        padding: '4px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 500,
                        background: p.is_visible ? '#F8D7DA' : '#E1F4E5', color: p.is_visible ? '#DC3545' : '#198754'
                      }}
                    >
                      {p.is_visible ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: '#FBF6F0' }}>
      <Sidebar />
      <div style={{ 
        flex: 1, overflowY: 'auto', padding: '40px 48px', 
        backgroundColor: '#FFFFFF', borderTopLeftRadius: 32, 
        boxShadow: '-8px 0 32px rgba(0,0,0,0.03)' 
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, color: '#111827', letterSpacing: '-0.5px' }}>Dashboard</h1>
            <p style={{ color: '#6B7280', fontSize: 15, marginTop: 6 }}>Welcome back! Here's your store overview.</p>
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            <button onClick={() => setViewAll(true)} style={{ 
              padding: '12px 24px', borderRadius: 14, border: '1px solid #E5E7EB', 
              background: '#FFF', cursor: 'pointer', fontWeight: 600, fontSize: 14,
              color: '#374151', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', transition: 'all 0.2s'
            }}>
              View All Products
            </button>
            <button onClick={fetchData} style={{ 
              padding: '12px 24px', borderRadius: 14, border: 'none', 
              background: 'linear-gradient(135deg, #3E1F08, #5C2E0F)', color: 'white', 
              cursor: 'pointer', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: '0 8px 16px rgba(62, 31, 8, 0.2)', transition: 'transform 0.2s'
            }}>
              <RefreshCw size={18} /> Refresh
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 40 }}>
          {statCards.map((card, i) => (
            <div key={i} style={{ 
              background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)',
              borderRadius: 20, padding: 24, border: '1px solid rgba(229, 231, 235, 0.5)',
              boxShadow: '0 10px 24px rgba(0,0,0,0.03)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#6B7280', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{card.label}</p>
                  <p style={{ fontSize: 36, fontWeight: 800, color: '#111827' }}>{card.value}</p>
                </div>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <card.icon size={28} color={card.color} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          {/* Recent Products */}
          <div style={{ 
            background: 'white', borderRadius: 24, padding: 32, 
            border: '1px solid #E5E7EB', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' 
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Recent Products</h2>
              <button onClick={() => setViewAll(true)} style={{ color: '#3E1F08', fontWeight: 600, fontSize: 14, background: 'none', border: 'none', cursor: 'pointer' }}>See All</button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {recentProducts.map(p => (
                <div key={p.id} style={{ 
                  display: 'flex', alignItems: 'center', gap: 16, padding: '16px', 
                  borderRadius: 16, background: '#F9FAFB', border: '1px solid #F3F4F6'
                }}>
                  {p.image_url ? (
                    <img src={p.image_url} alt={p.name} style={{ width: 56, height: 56, borderRadius: 12, objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: 56, height: 56, borderRadius: 12, background: '#F5E0C0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ShoppingBag size={24} color="#3E1F08" />
                    </div>
                  )}
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 4 }}>{p.name}</p>
                    <p style={{ fontSize: 14, color: '#6B7280', fontWeight: 500 }}>₱{Number(p.price).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Log */}
          <div style={{ 
            background: 'white', borderRadius: 24, padding: 32, 
            border: '1px solid #E5E7EB', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' 
          }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111827', marginBottom: 24 }}>Activity Log</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {activityLogs.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <p style={{ color: '#9CA3AF', fontSize: 15 }}>No activity recorded yet</p>
                </div>
              ) : (
                activityLogs.map((log, i) => (
                  <div key={i} style={{ display: 'flex', gap: 16 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#3E1F08', marginTop: 6 }} />
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 4 }}>{log.action}</p>
                      <p style={{ fontSize: 12, color: '#6B7280' }}>{new Date(log.created_at).toLocaleString()}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
