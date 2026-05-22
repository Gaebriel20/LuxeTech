import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Shield, ArrowRight } from 'lucide-react';

const AccessSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="access-gradient-bg">
      {/* Top Navigation */}
      <nav className="access-top-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '20px', fontWeight: 800, color: '#0A2B1D' }}>
          Balai Basics
        </div>
        <div className="nav-links-right">
          <Link to="/user/signin" className="nav-link-text">Sign In</Link>
          <Link to="/signup" className="nav-btn-solid">Sign Up</Link>
        </div>
      </nav>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '120px 24px 60px' }}>
        <div className="access-header" style={{ marginBottom: 60 }}>
          <h1 className="access-title" style={{ fontSize: 42, marginBottom: 16 }}>Welcome to Balai Basics</h1>
          <p className="access-subtitle" style={{ fontSize: 16 }}>Please select your access level to continue to the platform.</p>
        </div>

        <div className="access-options" style={{ maxWidth: 900, width: '100%' }}>
          <button 
            className="access-card"
            onClick={() => navigate('/user/signin')}
            style={{ padding: 40, border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.03)' }}
          >
            <div className="access-icon-wrapper" style={{ backgroundColor: '#F5E0C0', marginBottom: 24 }}>
              <User size={28} color="#3E1F08" />
            </div>
            <div className="access-content">
              <h2 className="access-card-title" style={{ fontSize: 24, marginBottom: 12 }}>Shop Furniture</h2>
              <p className="access-card-desc" style={{ marginBottom: 32 }}>Discover quality home furniture</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#3E1F08' }}>
                Enter Storefront <ArrowRight size={16} />
              </div>
            </div>
          </button>

          <button 
            className="access-card"
            onClick={() => navigate('/admin/signin')}
            style={{ padding: 40, border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.03)' }}
          >
            <div className="access-icon-wrapper" style={{ backgroundColor: '#F3EBE1', marginBottom: 24 }}>
              <Shield size={28} color="#8B6B4A" />
            </div>
            <div className="access-content">
              <h2 className="access-card-title" style={{ fontSize: 24, marginBottom: 12 }}>Admin Access</h2>
              <p className="access-card-desc" style={{ marginBottom: 32 }}>Manage your store and inventory</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#8B6B4A' }}>
                Access Dashboard <ArrowRight size={16} />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccessSelection;
