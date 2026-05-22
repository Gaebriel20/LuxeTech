import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Box, BarChart2, Settings, HelpCircle, LogOut, Plus } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        {/* Replace with actual logo SVG if needed */}
        <div style={{width: 24, height: 24, backgroundColor: 'var(--primary-dark)', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10}}>BB</div>
        Balai Basics
      </div>
      
      <div className="sidebar-profile">
        <img src="https://ui-avatars.com/api/?name=Admin+User&background=3E1F08&color=fff" alt="Admin Avatar" />
        <div className="profile-info">
          <h4>Balai Basics Admin</h4>
          <p>Store Management</p>
        </div>
      </div>

      <nav className="nav-links">
        <NavLink to="/dashboard" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
          <LayoutDashboard size={20} /> Dashboard
        </NavLink>
        <NavLink to="/orders" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
          <ShoppingBag size={20} /> Orders
        </NavLink>
        <NavLink to="/products" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
          <Box size={20} /> Products
        </NavLink>
        <NavLink to="/analytics" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
          <BarChart2 size={20} /> Analytics
        </NavLink>
        <NavLink to="/settings" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
          <Settings size={20} /> Settings
        </NavLink>
        <NavLink to="/help" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>
          <HelpCircle size={20} /> Help
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <button className="btn-primary" onClick={() => navigate('/products/new')}>
          <Plus size={18} /> New Product
        </button>
        <button className="logout-btn" onClick={() => alert('Logged out')}>
          <LogOut size={20} /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
