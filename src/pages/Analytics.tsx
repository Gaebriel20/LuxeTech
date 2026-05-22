import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, DollarSign, ShoppingBag, Users } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Sidebar from '../components/Sidebar';

export default function Analytics() {
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const { data: ordersData } = await supabase.from('orders').select('*').order('created_at', { ascending: true });
      const { data: productsData } = await supabase.from('products').select('*');
      if (ordersData) setOrders(ordersData);
      if (productsData) setProducts(productsData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const getChartData = () => {
    const grouped: { [key: string]: number } = {};
    orders.forEach(order => {
      const d = new Date(order.created_at);
      let key = '';
      if (timeframe === 'daily') key = d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' });
      else if (timeframe === 'weekly') {
        const weekStart = new Date(d);
        weekStart.setDate(d.getDate() - d.getDay());
        key = `Week of ${weekStart.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}`;
      } else key = d.toLocaleDateString('en-PH', { month: 'long', year: 'numeric' });
      grouped[key] = (grouped[key] || 0) + Number(order.total);
    });
    return Object.entries(grouped).map(([name, total]) => ({ name, total }));
  };

  const getTopLocations = () => {
    const locations: { [key: string]: number } = {};
    orders.forEach(order => {
      if (!order.shipping_address) return;
      // Extract city (assuming format "Street, City, Zip" or just using the whole thing if not found)
      const parts = order.shipping_address.split(',');
      const city = parts.length >= 2 ? parts[1].trim() : 'Unknown';
      locations[city] = (locations[city] || 0) + 1;
    });
    return Object.entries(locations)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // top 5
  };

  const totalRevenue = orders.reduce((s, o) => s + Number(o.total), 0);
  const deliveredOrders = orders.filter(o => o.status === 'Delivered').length;

  const statCards = [
    { label: 'Total Revenue', value: `₱${totalRevenue.toFixed(2)}`, icon: DollarSign, color: '#3E1F08', bg: '#F5E0C0' },
    { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: '#1D4ED8', bg: '#DBEAFE' },
    { label: 'Delivered', value: deliveredOrders, icon: TrendingUp, color: '#198754', bg: '#E1F4E5' },
    { label: 'Products', value: products.length, icon: Users, color: '#856404', bg: '#FFF3CD' },
  ];

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <div style={{ padding: 32 }}>
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1A1A1A' }}>Analytics</h1>
            <p style={{ color: '#6B7280', fontSize: 14, marginTop: 4 }}>Track your store performance</p>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 32 }}>
            {statCards.map((card, i) => (
              <div key={i} style={{ background: 'white', borderRadius: 12, padding: 24, border: '1px solid #E5E7EB' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 8 }}>{card.label}</p>
                    <p style={{ fontSize: 28, fontWeight: 700, color: '#1A1A1A' }}>{card.value}</p>
                  </div>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <card.icon size={24} color={card.color} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chart and Locations */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
            <div style={{ background: 'white', borderRadius: 12, padding: 24, border: '1px solid #E5E7EB' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>Sales Over Time</h2>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(['daily', 'weekly', 'monthly'] as const).map(tf => (
                    <button key={tf} onClick={() => setTimeframe(tf)}
                      style={{
                        padding: '6px 16px', borderRadius: 20, border: '1px solid #E5E7EB', fontSize: 13, cursor: 'pointer', fontWeight: 500,
                        background: timeframe === tf ? '#3E1F08' : 'white', color: timeframe === tf ? 'white' : '#374151',
                        textTransform: 'capitalize',
                      }}
                    >{tf}</button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={getChartData()}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6B7280' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} />
                  <Tooltip formatter={(value: any) => [`₱${Number(value).toFixed(2)}`, 'Revenue']} />
                  <Bar dataKey="total" fill="#3E1F08" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: 'white', borderRadius: 12, padding: 24, border: '1px solid #E5E7EB' }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20 }}>Top Locations</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {getTopLocations().map((loc, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 32, height: 32, borderRadius: 8, background: '#F5E0C0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3E1F08', fontWeight: 700, fontSize: 13 }}>
                        {i + 1}
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 500, color: '#1A1A1A' }}>{loc.name}</span>
                    </div>
                    <span style={{ fontSize: 14, color: '#6B7280', fontWeight: 500 }}>{loc.count} orders</span>
                  </div>
                ))}
                {getTopLocations().length === 0 && (
                  <p style={{ color: '#6B7280', fontSize: 14, textAlign: 'center', marginTop: 20 }}>No location data yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
