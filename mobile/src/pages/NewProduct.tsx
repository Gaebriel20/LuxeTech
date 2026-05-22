import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Grid, UploadCloud, ChevronRight } from 'lucide-react';

const NewProduct = () => {
  const navigate = useNavigate();
  const [visibility, setVisibility] = useState(true);
  const [featured, setFeatured] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '100vh', backgroundColor: '#F8FAFC' }}>
      {/* Top App Bar */}
      <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '16px 32px', 
        backgroundColor: 'white', 
        borderBottom: '1px solid #E5E7EB' 
      }}>
        <div style={{ position: 'relative', width: 400 }}>
          <Search size={18} color="#9CA3AF" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
          <input 
            type="text" 
            placeholder="Search Balai Basics Admin..." 
            style={{ 
              width: '100%', 
              padding: '10px 16px 10px 44px', 
              backgroundColor: '#F3F4F6', 
              border: 'none', 
              borderRadius: 24, 
              fontSize: 14 
            }} 
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Bell size={20} color="#4B5563" /></button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Grid size={20} color="#4B5563" /></button>
          <img src="https://ui-avatars.com/api/?name=Admin+User&background=3E1F08&color=fff" alt="Avatar" style={{ width: 32, height: 32, borderRadius: '50%' }} />
        </div>
      </header>

      {/* Page Content */}
      <div style={{ padding: '32px', flex: 1 }}>
        {/* Page Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#6B7280', marginBottom: 8, fontWeight: 500 }}>
              Products <ChevronRight size={14} /> <span style={{ color: '#111827' }}>Add New</span>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#111827', margin: 0 }}>Add New Product</h1>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button 
              onClick={() => navigate('/products')}
              style={{ padding: '10px 24px', backgroundColor: 'white', border: '1px solid #D1D5DB', borderRadius: 24, fontSize: 14, fontWeight: 600, color: '#374151', cursor: 'pointer' }}
            >
              Discard
            </button>
            <button 
              style={{ padding: '10px 24px', backgroundColor: '#3E1F08', border: 'none', borderRadius: 24, fontSize: 14, fontWeight: 600, color: 'white', cursor: 'pointer' }}
            >
              Save Product
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Basic Info Card */}
            <div style={{ backgroundColor: 'white', borderRadius: 12, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, color: '#111827', marginBottom: 20 }}>Basic Information</h2>
              
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 14, color: '#374151', marginBottom: 8 }}>Product Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Minimalist Ceramic Vase" 
                  style={{ width: '100%', padding: '10px 16px', border: '1px solid #D1D5DB', borderRadius: 8, fontSize: 14 }} 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 14, color: '#374151', marginBottom: 8 }}>Description</label>
                <textarea 
                  placeholder="Enter product description..." 
                  rows={6}
                  style={{ width: '100%', padding: '12px 16px', border: '1px solid #D1D5DB', borderRadius: 8, fontSize: 14, resize: 'vertical' }} 
                ></textarea>
              </div>
            </div>

            {/* Pricing & Inventory Card */}
            <div style={{ backgroundColor: 'white', borderRadius: 12, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, color: '#111827', marginBottom: 20 }}>Pricing & Inventory</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 14, color: '#374151', marginBottom: 8 }}>Price (USD)</label>
                  <input 
                    type="text" 
                    placeholder="$ 0.00" 
                    style={{ width: '100%', padding: '10px 16px', border: '1px solid #D1D5DB', borderRadius: 8, fontSize: 14 }} 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 14, color: '#374151', marginBottom: 8 }}>Stock Quantity</label>
                  <input 
                    type="number" 
                    placeholder="0" 
                    style={{ width: '100%', padding: '10px 16px', border: '1px solid #D1D5DB', borderRadius: 8, fontSize: 14 }} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Product Media Card */}
            <div style={{ backgroundColor: 'white', borderRadius: 12, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, color: '#111827', marginBottom: 20 }}>Product Media</h2>
              
              <div style={{ 
                border: '1px dashed #D1D5DB', 
                borderRadius: 8, 
                padding: '40px 24px', 
                textAlign: 'center', 
                backgroundColor: '#F9FAFB',
                cursor: 'pointer'
              }}>
                <div style={{ width: 48, height: 48, backgroundColor: '#F3F4F6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <UploadCloud size={24} color="#6B7280" />
                </div>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 8 }}>Click to upload or drag and drop</h3>
                <p style={{ fontSize: 12, color: '#6B7280' }}>SVG, PNG, JPG or GIF (max. 800x400px)</p>
              </div>
            </div>

            {/* Organization Card */}
            <div style={{ backgroundColor: 'white', borderRadius: 12, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, color: '#111827', marginBottom: 20 }}>Organization</h2>
              
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 14, color: '#374151', marginBottom: 8 }}>Category</label>
                <select style={{ width: '100%', padding: '10px 16px', border: '1px solid #D1D5DB', borderRadius: 8, fontSize: 14, backgroundColor: 'white', appearance: 'none', cursor: 'pointer' }}>
                  <option>Select category...</option>
                  <option>Living Room</option>
                  <option>Bedroom</option>
                  <option>Dining</option>
                  <option>Office</option>
                  <option>Outdoor</option>
                  <option>Storage</option>
                </select>
              </div>

              {/* Toggles */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 2 }}>Visibility</h4>
                    <p style={{ fontSize: 12, color: '#6B7280', margin: 0 }}>Publish this product immediately</p>
                  </div>
                  <div 
                    onClick={() => setVisibility(!visibility)}
                    style={{ 
                      width: 44, height: 24, 
                      backgroundColor: visibility ? '#2563EB' : '#D1D5DB', 
                      borderRadius: 12, 
                      position: 'relative', 
                      cursor: 'pointer',
                      transition: 'background-color 0.2s'
                    }}
                  >
                    <div style={{ 
                      width: 20, height: 20, 
                      backgroundColor: 'white', 
                      borderRadius: '50%', 
                      position: 'absolute', 
                      top: 2, 
                      left: visibility ? 22 : 2, 
                      transition: 'left 0.2s',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                    }} />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 2 }}>Featured Product</h4>
                    <p style={{ fontSize: 12, color: '#6B7280', margin: 0 }}>Display on home page</p>
                  </div>
                  <div 
                    onClick={() => setFeatured(!featured)}
                    style={{ 
                      width: 44, height: 24, 
                      backgroundColor: featured ? '#2563EB' : '#D1D5DB', 
                      borderRadius: 12, 
                      position: 'relative', 
                      cursor: 'pointer',
                      transition: 'background-color 0.2s'
                    }}
                  >
                    <div style={{ 
                      width: 20, height: 20, 
                      backgroundColor: 'white', 
                      borderRadius: '50%', 
                      position: 'absolute', 
                      top: 2, 
                      left: featured ? 22 : 2, 
                      transition: 'left 0.2s',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                    }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewProduct;
