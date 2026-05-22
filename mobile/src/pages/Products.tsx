import React, { useState } from 'react';
import { Search, SlidersHorizontal, Edit2, Plus, MoreVertical } from 'lucide-react';

const Products = () => {
  const [activeFilter, setActiveFilter] = useState('All Categories');

  return (
    <>
      <header className="page-header">
        <div className="page-title">
          <h1>Products</h1>
          <p>Manage your furniture inventory and stock levels.</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            + New Product
          </button>
        </div>
      </header>

      <div className="page-content">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32}}>
          <div className="search-bar">
            <Search size={16} color="var(--text-secondary)" />
            <input type="text" placeholder="Search furniture..." />
          </div>
          
          <div className="filter-pills" style={{marginBottom: 0}}>
            {['All Categories', 'Living Room', 'Bedroom', 'Dining', 'Outdoor'].map(filter => (
              <div 
                key={filter}
                className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </div>
            ))}
            <div className="filter-pill" style={{display: 'flex', alignItems: 'center', gap: 6}}>
              <SlidersHorizontal size={14} /> More Filter
            </div>
          </div>
        </div>

        <div className="product-grid">
          {/* Product 1 - Oslo Lounge Chair */}
          <div className="product-card">
            <div className="product-card-img-wrapper">
              <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop" alt="Oslo Lounge Chair" className="product-card-img" />
              <button className="product-edit-btn"><Edit2 size={14} /></button>
            </div>
            <div className="product-card-content">
              <div className="product-card-header">
                <span className="product-card-category">LIVING ROOM</span>
                <span className="product-card-stock stock-in">In Stock</span>
              </div>
              <h3 className="product-card-title">Oslo Lounge Chair</h3>
              <div className="product-card-stock-count">Stock: 38</div>
              <div className="product-card-footer">
                <div className="product-card-price">₱12,500</div>
                <button style={{color: 'var(--text-secondary)'}}><MoreVertical size={18} /></button>
              </div>
            </div>
          </div>

          {/* Product 2 - Nordic Bed Frame */}
          <div className="product-card">
            <div className="product-card-img-wrapper">
              <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop" alt="Nordic Bed Frame" className="product-card-img" />
              <button className="product-edit-btn"><Edit2 size={14} /></button>
            </div>
            <div className="product-card-content">
              <div className="product-card-header">
                <span className="product-card-category">BEDROOM</span>
                <span className="product-card-stock stock-low">Low Stock</span>
              </div>
              <h3 className="product-card-title">Nordic Bed Frame</h3>
              <div className="product-card-stock-count" style={{color: 'var(--danger-text)'}}>Stock: 6</div>
              <div className="product-card-footer">
                <div className="product-card-price">₱24,800</div>
                <button style={{color: 'var(--text-secondary)'}}><MoreVertical size={18} /></button>
              </div>
            </div>
          </div>

          {/* Product 3 - Walnut Dining Set */}
          <div className="product-card">
            <div className="product-card-img-wrapper">
              <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=400&fit=crop" alt="Walnut Dining Set" className="product-card-img" />
              <button className="product-edit-btn"><Edit2 size={14} /></button>
            </div>
            <div className="product-card-content">
              <div className="product-card-header">
                <span className="product-card-category">DINING</span>
                <span className="product-card-stock stock-in">In Stock</span>
              </div>
              <h3 className="product-card-title">Walnut Dining Set</h3>
              <div className="product-card-stock-count">Stock: 15</div>
              <div className="product-card-footer">
                <div className="product-card-price">₱38,000</div>
                <button style={{color: 'var(--text-secondary)'}}><MoreVertical size={18} /></button>
              </div>
            </div>
          </div>

          {/* Product 4 - Rattan Side Table */}
          <div className="product-card">
            <div className="product-card-img-wrapper">
              <img src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400&h=400&fit=crop" alt="Rattan Side Table" className="product-card-img" />
              <button className="product-edit-btn"><Edit2 size={14} /></button>
            </div>
            <div className="product-card-content">
              <div className="product-card-header">
                <span className="product-card-category">ACCENT</span>
                <span className="product-card-stock stock-in">In Stock</span>
              </div>
              <h3 className="product-card-title">Rattan Side Table</h3>
              <div className="product-card-stock-count">Stock: 72</div>
              <div className="product-card-footer">
                <div className="product-card-price">₱6,200</div>
                <button style={{color: 'var(--text-secondary)'}}><MoreVertical size={18} /></button>
              </div>
            </div>
          </div>

          {/* Product 5 - Linen Sofa */}
          <div className="product-card">
            <div className="product-card-img-wrapper">
              <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop" alt="Linen Sofa" className="product-card-img" />
              <button className="product-edit-btn"><Edit2 size={14} /></button>
            </div>
            <div className="product-card-content">
              <div className="product-card-header">
                <span className="product-card-category">LIVING ROOM</span>
                <span className="product-card-stock stock-in">In Stock</span>
              </div>
              <h3 className="product-card-title">Linen 3-Seater Sofa</h3>
              <div className="product-card-stock-count">Stock: 22</div>
              <div className="product-card-footer">
                <div className="product-card-price">₱32,500</div>
                <button style={{color: 'var(--text-secondary)'}}><MoreVertical size={18} /></button>
              </div>
            </div>
          </div>

          {/* Add Product */}
          <div className="add-product-card">
            <div className="add-icon-wrapper"><Plus size={24} /></div>
            <div style={{textAlign: 'center'}}>
              <h3 style={{fontSize: 16, fontWeight: 600, marginBottom: 4}}>Add Product</h3>
              <p style={{fontSize: 12, color: 'var(--text-secondary)'}}>Create a new item in<br/>your inventory</p>
            </div>
          </div>
        </div>
        
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32, paddingTop: 24}}>
          <div style={{fontSize: 14, color: 'var(--text-secondary)'}}>Showing 1 to 5 of 46 products</div>
          <div style={{display: 'flex', gap: 8}}>
            <button className="btn-secondary" style={{padding: '6px 16px', borderRadius: 20}}>Previous</button>
            <button className="btn-secondary" style={{padding: '6px 16px', borderRadius: 20}}>Next</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
