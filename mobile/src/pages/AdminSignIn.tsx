import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, EyeOff, Eye } from 'lucide-react';
import { supabase } from '../lib/supabase';

const AdminSignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="split-layout">
      {/* Left side: Hero Image */}
      <div 
        className="auth-hero"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1770&auto=format&fit=crop")',
          backgroundPosition: 'center center'
        }}
      >
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 50%)'}}></div>
        
        <div className="auth-hero-content" style={{paddingBottom: 40}}>
          <h1 className="auth-hero-title" style={{fontSize: 36, marginBottom: 12}}>Beautiful Furniture, Crafted for Life.</h1>
          <p className="auth-hero-subtitle" style={{fontSize: 16, opacity: 0.9, maxWidth: 380}}>
            Manage your store, curate collections, and bring warmth and comfort to every home.
          </p>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="auth-form-side" style={{backgroundColor: 'white'}}>
        <div style={{maxWidth: 400, width: '100%', padding: '0 24px'}}>
          <div style={{textAlign: 'center', marginBottom: 48}}>
            <h1 style={{fontSize: 32, fontWeight: 800, color: '#3E1F08', marginBottom: 12}}>Balai Basics</h1>
            <p style={{color: 'var(--text-secondary)', fontSize: 15}}>Welcome back. Please enter your details.</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSignIn} className="auth-form">
            <div style={{marginBottom: 24}}>
              <label style={{display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 8, color: 'var(--text-primary)'}}>Email</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  className="icon-padding"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{border: '1px solid var(--border-color)', backgroundColor: 'transparent'}}
                />
              </div>
            </div>

            <div style={{marginBottom: 24}}>
              <label style={{display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 8, color: 'var(--text-primary)'}}>Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  className="icon-padding"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{border: '1px solid var(--border-color)', backgroundColor: 'transparent'}}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{position: 'absolute', right: 16, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)'}}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <input type="checkbox" id="remember" style={{width: 16, height: 16, accentColor: '#3E1F08'}} />
                <label htmlFor="remember" style={{fontSize: 13, color: 'var(--text-secondary)'}}>Remember me</label>
              </div>
              <button type="button" style={{background: 'none', border: 'none', fontSize: 13, fontWeight: 600, color: '#3E1F08', cursor: 'pointer'}}>
                Forgot Password?
              </button>
            </div>

            <button type="submit" className="btn-primary auth-submit" disabled={loading} style={{backgroundColor: '#3E1F08', borderRadius: 28, height: 52}}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div style={{textAlign: 'center', marginTop: 32, fontSize: 14, color: 'var(--text-secondary)'}}>
            Don't have an account? <Link to="/signup" style={{color: '#3E1F08', fontWeight: 600, textDecoration: 'none'}}>Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSignIn;
