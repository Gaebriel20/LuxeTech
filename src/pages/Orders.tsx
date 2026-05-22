import React, { useEffect, useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Sidebar from '../components/Sidebar';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('orders')
        .select('*, profiles(full_name, avatar_url)')
        .order('created_at', { ascending: false });
      if (data) setOrders(data);
      setLoading(false);
    };
    fetchOrders();
  }, []);

  const statusColors: any = {
    'In Transit': { bg: '#DBEAFE', text: '#1D4ED8' },
    'Delivered': { bg: '#E1F4E5', text: '#198754' },
    'Cancelled': { bg: '#F8D7DA', text: '#DC3545' },
    'Pending': { bg: '#FFF3CD', text: '#856404' },
  };

  const filtered = orders.filter(o => {
    const matchStatus = statusFilter === 'All' || o.status === statusFilter;
    const matchSearch = (o.profiles?.full_name || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <div style={{ padding: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1A1A1A' }}>Orders</h1>
              <p style={{ color: '#6B7280', fontSize: 14, marginTop: 4 }}>{orders.length} total orders</p>
            </div>
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 24, alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: 300 }}>
              <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input type="text" placeholder="Search by customer..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none' }} />
            </div>
            {['All', 'In Transit', 'Delivered', 'Cancelled'].map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                style={{
                  padding: '8px 16px', borderRadius: 20, border: '1px solid #E5E7EB', fontSize: 13, fontWeight: 500, cursor: 'pointer',
                  background: statusFilter === s ? '#3E1F08' : 'white', color: statusFilter === s ? 'white' : '#374151'
                }}
              >{s}</button>
            ))}
          </div>

          {/* Orders Table */}
          <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E5E7EB', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                  {['Customer', 'Total', 'Status', 'Date'].map(h => (
                    <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#6B7280' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={4} style={{ padding: 40, textAlign: 'center', color: '#6B7280' }}>Loading orders...</td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={4} style={{ padding: 40, textAlign: 'center', color: '#6B7280' }}>No orders found</td></tr>
                ) : (
                  filtered.map(order => {
                    const sc = statusColors[order.status] || { bg: '#F3F4F6', text: '#374151' };
                    return (
                      <tr key={order.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                        <td style={{ padding: '14px 20px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <img
                              src={order.profiles?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(order.profiles?.full_name || 'User')}&background=3E1F08&color=fff&size=32`}
                              alt="" style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                            <span style={{ fontSize: 14, fontWeight: 500 }}>{order.profiles?.full_name || 'Unknown'}</span>
                          </div>
                        </td>
                        <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 600 }}>₱{Number(order.total).toFixed(2)}</td>
                        <td style={{ padding: '14px 20px' }}>
                          <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: sc.bg, color: sc.text }}>{order.status}</span>
                        </td>
                        <td style={{ padding: '14px 20px', fontSize: 13, color: '#6B7280' }}>{new Date(order.created_at).toLocaleDateString()}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
