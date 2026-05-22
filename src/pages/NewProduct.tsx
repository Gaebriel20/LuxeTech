import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, X, Image } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Sidebar from '../components/Sidebar';

const NewProduct = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('Living Room');
  const [isFeatured, setIsFeatured] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [colors, setColors] = useState<string[]>([]);
  const [colorInput, setColorInput] = useState('');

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

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) { alert('Please select a JPEG, PNG, or WebP image'); return; }
    if (file.size > 5 * 1024 * 1024) { alert('Image must be under 5MB'); return; }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const addColor = () => {
    if (colorInput.trim() && !colors.includes(colorInput.trim())) {
      setColors([...colors, colorInput.trim()]);
      setColorInput('');
    }
  };

  const sanitize = (str: string) => str.replace(/[<>]/g, '');

  const handleSave = async () => {
    if (!name || !price) { alert('Product name and price are required'); return; }
    setLoading(true);
    let imageUrl = null;
    if (imageFile) {
      const ext = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage.from('product_images').upload(fileName, imageFile);
      if (!uploadError) {
        const { data: urlData } = supabase.storage.from('product_images').getPublicUrl(fileName);
        imageUrl = urlData.publicUrl;
      }
    }

    const { error } = await supabase.from('products').insert([{
      name: sanitize(name), description: sanitize(description), price: parseFloat(price),
      stock: parseInt(stock) || 0, category, is_featured: isFeatured,
      image_url: imageUrl, colors,
    }]);

    if (error) {
      alert('Error adding product: ' + error.message);
    } else {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('activity_logs').insert([{
          user_id: user.id, action: `Added new product: ${sanitize(name)}`
        }]);
      }
      navigate('/products');
    }
    setLoading(false);
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', backgroundColor: '#F8FAFC', overflowY: 'auto' }}>
          <div style={{ padding: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
              <div>
                <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1A1A1A' }}>Add New Product</h1>
                <p style={{ color: '#6B7280', marginTop: 4 }}>Fill in the details below to add a new furniture item.</p>
              </div>
              <img
                src={profile?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || 'Admin')}&background=3E1F08&color=fff`}
                alt="Admin" style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
              {/* Left: Image Upload */}
              <div style={{ background: 'white', borderRadius: 12, padding: 24, border: '1px solid #E5E7EB' }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Product Image</h3>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    border: '2px dashed #D1D5DB', borderRadius: 12, padding: 48, textAlign: 'center', cursor: 'pointer',
                    background: imagePreview ? 'none' : '#FAFAFA', position: 'relative', overflow: 'hidden',
                  }}
                >
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" style={{ width: '100%', maxHeight: 300, objectFit: 'contain', borderRadius: 8 }} />
                  ) : (
                    <>
                      <UploadCloud size={40} color="#9CA3AF" style={{ marginBottom: 12 }} />
                      <p style={{ color: '#6B7280', marginBottom: 4 }}>Click to upload product image</p>
                      <p style={{ color: '#9CA3AF', fontSize: 12 }}>JPEG, PNG, WebP · Max 5MB</p>
                    </>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageSelect} style={{ display: 'none' }} />
                {imagePreview && (
                  <button onClick={() => { setImageFile(null); setImagePreview(null); }}
                    style={{ marginTop: 12, padding: '8px 16px', borderRadius: 8, border: '1px solid #E5E7EB', background: 'white', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <X size={14} /> Remove
                  </button>
                )}
              </div>

              {/* Right: Form */}
              <div style={{ background: 'white', borderRadius: 12, padding: 24, border: '1px solid #E5E7EB' }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Product Details</h3>
                {[
                  { label: 'Product Name', value: name, setter: setName, type: 'text', placeholder: 'e.g. Modern Sofa' },
                  { label: 'Price (₱)', value: price, setter: setPrice, type: 'number', placeholder: '0.00' },
                  { label: 'Stock Quantity', value: stock, setter: setStock, type: 'number', placeholder: '0' },
                ].map(field => (
                  <div key={field.label} style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>{field.label}</label>
                    <input
                      type={field.type} value={field.value} onChange={e => field.setter(e.target.value)} placeholder={field.placeholder}
                      style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none' }}
                    />
                  </div>
                ))}

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>Category</label>
                  <select value={category} onChange={e => setCategory(e.target.value)}
                    style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14 }}>
                    {['Living Room', 'Bedroom', 'Dining', 'Outdoor', 'Office', 'Storage'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>Description</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe this product..."
                    style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, minHeight: 80, resize: 'vertical' }} />
                </div>

                {/* Colors */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>Color Variations</label>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                    <input value={colorInput} onChange={e => setColorInput(e.target.value)} placeholder="e.g. Walnut"
                      style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14 }}
                      onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addColor())} />
                    <button onClick={addColor} style={{ padding: '10px 16px', borderRadius: 8, background: '#3E1F08', color: 'white', border: 'none', cursor: 'pointer', fontSize: 13 }}>Add</button>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {colors.map((c, i) => (
                      <span key={i} style={{ padding: '4px 12px', borderRadius: 20, background: '#F5E0C0', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
                        {c} <button onClick={() => setColors(colors.filter((_, j) => j !== i))} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><X size={12} /></button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Featured */}
                <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input type="checkbox" checked={isFeatured} onChange={e => setIsFeatured(e.target.checked)} style={{ width: 16, height: 16, accentColor: '#3E1F08' }} />
                  <label style={{ fontSize: 14, fontWeight: 500 }}>Feature this product on the homepage</label>
                </div>

                <button onClick={handleSave} disabled={loading}
                  style={{ width: '100%', padding: 14, borderRadius: 8, background: '#3E1F08', color: 'white', border: 'none', fontWeight: 600, fontSize: 16, cursor: 'pointer', opacity: loading ? 0.6 : 1 }}>
                  {loading ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewProduct;
