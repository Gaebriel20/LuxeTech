import React, { useState, useEffect } from 'react';
import { Search, Edit2, Eye, EyeOff, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Sidebar from '../components/Sidebar';

const Products = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [editProduct, setEditProduct] = useState<any>(null);
  const [editForm, setEditForm] = useState({ name: '', price: '', stock: '', category: '', description: '', is_featured: false });

  const categories = ['All', 'Living Room', 'Bedroom', 'Dining', 'Outdoor', 'Office', 'Storage'];

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (data) setProducts(data);
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const openEdit = (product: any) => {
    setEditProduct(product);
    setEditForm({
      name: product.name, price: product.price, stock: product.stock,
      category: product.category || '', description: product.description || '', is_featured: product.is_featured || false
    });
  };

  const saveEdit = async () => {
    if (!editProduct) return;
    await supabase.from('products').update({
      name: editForm.name, price: parseFloat(editForm.price), stock: parseInt(editForm.stock),
      category: editForm.category, description: editForm.description, is_featured: editForm.is_featured
    }).eq('id', editProduct.id);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('activity_logs').insert([{ user_id: user.id, action: `Edited product: ${editForm.name}` }]);
    }
    setEditProduct(null);
    fetchProducts();
  };

  const deleteProduct = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      await supabase.from('products').delete().eq('id', id);
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('activity_logs').insert([{ user_id: user.id, action: `Deleted product: ${name}` }]);
      }
      fetchProducts();
    }
  };

  const filtered = products.filter(p => {
    const matchCategory = activeFilter === 'All' || p.category === activeFilter;
    const matchSearch = p.name?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <div style={{ padding: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1A1A1A' }}>Products</h1>
          </div>

          {/* Search & Filter */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 24, alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: 400 }}>
              <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input
                type="text" placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveFilter(cat)}
                  style={{
                    padding: '8px 16px', borderRadius: 20, border: '1px solid #E5E7EB', fontSize: 13, fontWeight: 500, cursor: 'pointer',
                    background: activeFilter === cat ? '#3E1F08' : 'white', color: activeFilter === cat ? 'white' : '#374151'
                  }}
                >{cat}</button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
            {filtered.map(p => (
              <div key={p.id} style={{ background: 'white', borderRadius: 12, border: '1px solid #E5E7EB', overflow: 'hidden' }}>
                {p.image_url ? (
                  <img src={p.image_url} alt={p.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: 180, background: '#F5E0C0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3E1F08', fontSize: 48, fontWeight: 700 }}>BB</div>
                )}
                <div style={{ padding: 16 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{p.name}</h3>
                  <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 4 }}>₱{Number(p.price).toFixed(2)}</p>
                  <p style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 12 }}>Stock: {p.stock} · {p.category}</p>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => openEdit(p)} style={{ flex: 1, padding: '8px', borderRadius: 8, border: '1px solid #E5E7EB', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: 13, fontWeight: 500 }}>
                      <Edit2 size={14} /> Edit
                    </button>
                    <button onClick={() => deleteProduct(p.id, p.name)} style={{ flex: 1, padding: '8px', borderRadius: 8, border: 'none', background: '#FEE2E2', color: '#991B1B', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: 13, fontWeight: 500 }}>
                      <X size={14} /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Edit Modal */}
        {editProduct && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
            <div style={{ background: 'white', borderRadius: 16, padding: 32, width: 480, maxHeight: '90vh', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                <h2 style={{ fontSize: 20, fontWeight: 700 }}>Edit Product</h2>
                <button onClick={() => setEditProduct(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
              </div>
              {[
                { label: 'Name', key: 'name', type: 'text' },
                { label: 'Price', key: 'price', type: 'number' },
                { label: 'Stock', key: 'stock', type: 'number' },
              ].map(field => (
                <div key={field.key} style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>{field.label}</label>
                  <input
                    type={field.type} value={(editForm as any)[field.key]}
                    onChange={e => setEditForm({ ...editForm, [field.key]: e.target.value })}
                    style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none' }}
                  />
                </div>
              ))}
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>Category</label>
                <select value={editForm.category} onChange={e => setEditForm({ ...editForm, category: e.target.value })}
                  style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14 }}>
                  {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>Description</label>
                <textarea value={editForm.description} onChange={e => setEditForm({ ...editForm, description: e.target.value })}
                  style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, minHeight: 80, resize: 'vertical' }} />
              </div>
              <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" checked={editForm.is_featured} onChange={e => setEditForm({ ...editForm, is_featured: e.target.checked })} style={{ width: 16, height: 16, accentColor: '#3E1F08' }} />
                <label style={{ fontSize: 14, fontWeight: 500 }}>Feature this product on the homepage</label>
              </div>
              <button onClick={saveEdit} style={{ width: '100%', padding: 12, borderRadius: 8, background: '#3E1F08', color: 'white', border: 'none', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
                Save Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
