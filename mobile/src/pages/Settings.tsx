import React, { useState } from 'react';
import { Store, User, Bell, Shield } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('store');

  return (
    <>
      <header className="page-header">
        <div className="page-title">
          <h1>Settings</h1>
          <p>Manage your store preferences, account details, and security.</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            Save Changes
          </button>
        </div>
      </header>

      <div className="page-content">
        <div className="settings-layout">
          <div className="settings-sidebar">
            <div 
              className={`settings-nav-link ${activeTab === 'store' ? 'active' : ''}`}
              onClick={() => setActiveTab('store')}
              style={{cursor: 'pointer'}}
            >
              <Store size={18} /> Store Information
            </div>
            <div 
              className={`settings-nav-link ${activeTab === 'account' ? 'active' : ''}`}
              onClick={() => setActiveTab('account')}
              style={{cursor: 'pointer'}}
            >
              <User size={18} /> Account & Profile
            </div>
            <div 
              className={`settings-nav-link ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
              style={{cursor: 'pointer'}}
            >
              <Bell size={18} /> Notifications
            </div>
            <div 
              className={`settings-nav-link ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
              style={{cursor: 'pointer'}}
            >
              <Shield size={18} /> Security
            </div>
          </div>

          <div className="settings-content">
            <div className="settings-section">
              <div className="settings-section-header">
                <Store size={20} color="var(--primary-dark)" />
                <h2 className="settings-section-title">Store Information</h2>
              </div>
              
              <div className="input-group">
                <label>Store Name</label>
                <input type="text" className="input-field" defaultValue="Balai Basics" />
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>Contact Email</label>
                  <input type="email" className="input-field" defaultValue="support@balaibasics.com" />
                </div>
                <div className="input-group">
                  <label>Default Currency</label>
                  <select className="input-field">
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                  </select>
                </div>
              </div>

              <div className="input-group">
                <label>Store Description</label>
                <textarea 
                  className="input-field" 
                  rows={4}
                  defaultValue="Quality home furniture and decor for every room. Crafted for comfort, designed for life."
                ></textarea>
              </div>
            </div>

            <div className="settings-section">
              <div className="settings-section-header">
                <User size={20} color="var(--primary-dark)" />
                <h2 className="settings-section-title">Account & Profile</h2>
              </div>
              
              <div style={{display: 'flex', gap: 32, alignItems: 'center'}}>
                <div style={{position: 'relative'}}>
                  <img 
                    src="https://ui-avatars.com/api/?name=Admin+User&background=3E1F08&color=fff&size=100" 
                    alt="Profile" 
                    style={{width: 80, height: 80, borderRadius: '50%', objectFit: 'cover'}} 
                  />
                  <div style={{position: 'absolute', bottom: 0, right: 0, background: 'white', border: '1px solid var(--border-color)', borderRadius: '50%', padding: 4, display: 'flex', cursor: 'pointer'}}>
                    <User size={12} />
                  </div>
                </div>

                <div className="form-row" style={{flex: 1}}>
                  <div className="input-group">
                    <label>First Name</label>
                    <input type="text" className="input-field" defaultValue="Admin" />
                  </div>
                  <div className="input-group">
                    <label>Last Name</label>
                    <input type="text" className="input-field" defaultValue="User" />
                  </div>
                </div>
              </div>
            </div>

            <div className="settings-section">
              <div className="settings-section-header">
                <Bell size={20} color="var(--primary-dark)" />
                <h2 className="settings-section-title">Notifications</h2>
              </div>

              <div className="notification-item">
                <div className="notification-info">
                  <h4>Order Updates</h4>
                  <p>Receive emails when an order is placed or fulfilled.</p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="notification-item">
                <div className="notification-info">
                  <h4>Inventory Alerts</h4>
                  <p>Get notified when product stock is low.</p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="notification-item">
                <div className="notification-info">
                  <h4>Marketing Newsletter</h4>
                  <p>Receive updates on new features and Balai Basics news.</p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="settings-section">
              <div className="settings-section-header">
                <Shield size={20} color="var(--primary-dark)" />
                <h2 className="settings-section-title">Security</h2>
              </div>

              <div className="input-group">
                <label>Current Password</label>
                <input type="password" className="input-field" placeholder="••••••••" />
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>New Password</label>
                  <input type="password" className="input-field" placeholder="••••••••" />
                </div>
                <div className="input-group">
                  <label>Confirm New Password</label>
                  <input type="password" className="input-field" placeholder="••••••••" />
                </div>
              </div>

              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--border-color)'}}>
                <div>
                  <h4 style={{fontSize: 14, fontWeight: 500, marginBottom: 4}}>Two-Factor Authentication (2FA)</h4>
                  <p style={{fontSize: 12, color: 'var(--text-secondary)'}}>Add an extra layer of security to your account.</p>
                </div>
                <button className="btn-secondary" style={{borderRadius: 24}}>Enable 2FA</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Settings;
