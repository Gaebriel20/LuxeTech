import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';
import { Lock } from 'lucide-react';

export default function AdminSignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) navigate('/dashboard');
    });
  }, []);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields'); return; }
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
    } else {
      navigate('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="bb-web-auth-wrapper">
      {/* Left side: Beautiful Furniture Image */}
      <div className="bb-web-auth-image-side">
        <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=2000" alt="Premium Furniture" className="bb-web-auth-image" />
        <div className="bb-web-auth-overlay">
          <h2>Manage Your Masterpieces</h2>
          <p>Access your Balai Basics dashboard to oversee products, track orders, and elevate your store's performance.</p>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="bb-web-auth-form-side">
        <div className="bb-web-auth-form-container">
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: '#3E1F08', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 24, fontWeight: 700, color: '#F5E0C0' }}>
              BB
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1A1A1A', marginBottom: 4 }}>Admin Sign In</h1>
            <p style={{ color: '#6B7280', fontSize: 14 }}>Sign in to manage your store</p>
          </div>

          {error && (
            <div style={{ background: '#F8D7DA', color: '#DC3545', padding: '12px 16px', borderRadius: 8, marginBottom: 20, fontSize: 14, fontWeight: 500 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSignIn}>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6, color: '#374151' }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@balaibasics.com"
                style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none' }} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6, color: '#374151' }}>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none' }} />
            </div>
            <button type="submit" disabled={loading}
              style={{ width: '100%', padding: 14, borderRadius: 10, background: '#3E1F08', color: 'white', border: 'none', fontSize: 16, fontWeight: 600, cursor: 'pointer', opacity: loading ? 0.6 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Lock size={18} /> {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: '#6B7280' }}>
            Don't have an account? <Link to="/signup" style={{ color: '#3E1F08', fontWeight: 600, textDecoration: 'none' }}>Sign Up</Link>
          </p>
        </div>
      </div>

      <style>{`
        .bb-web-auth-wrapper { display: flex; min-height: 100vh; width: 100%; background-color: #FBF6F0; }
        .bb-web-auth-image-side { flex: 1.2; position: relative; display: none; }
        @media (min-width: 768px) { .bb-web-auth-image-side { display: block; } }
        .bb-web-auth-image { width: 100%; height: 100%; object-fit: cover; }
        .bb-web-auth-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(62, 31, 8, 0.9), transparent); display: flex; flex-direction: column; justify-content: flex-end; padding: 80px; }
        .bb-web-auth-overlay h2 { color: white; font-size: 48px; font-weight: 700; line-height: 1.1; margin-bottom: 16px; max-width: 600px; }
        .bb-web-auth-overlay p { color: #F5E0C0; font-size: 18px; max-width: 500px; line-height: 1.5; margin: 0; }
        .bb-web-auth-form-side { flex: 1; display: flex; align-items: center; justify-content: center; padding: 40px; }
        .bb-web-auth-form-container { width: 100%; max-width: 440px; background: white; padding: 48px; border-radius: 24px; box-shadow: 0 24px 48px rgba(62, 31, 8, 0.08); }
      `}</style>
    </div>
  );
}
