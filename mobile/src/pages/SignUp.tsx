import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, EyeOff, Eye, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

const SignUp = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !fullName) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError(null);

    // In a real app, you would pass fullName to user_metadata
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        }
      }
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      // Show success or navigate to check email
      alert('Signup successful! Please check your email.');
      navigate('/user/signin');
    }
  };

  return (
    <div className="split-layout">
      {/* Left side: Hero Image */}
      <div
        className="auth-hero"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1916&auto=format&fit=crop")'
        }}
      >
        <div className="auth-hero-logo">
          <div style={{ width: 24, height: 24, backgroundColor: 'white', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#3E1F08', fontSize: 10, fontWeight: 'bold' }}>BB</span>
          </div>
          Balai Basics
        </div>

        <div className="auth-hero-content">
          <h1 className="auth-hero-title">Your home, beautifully furnished.</h1>
          <p className="auth-hero-subtitle">
            Create your account and discover handcrafted furniture collections, personalized recommendations, and exclusive member offers.
          </p>
        </div>
      </div>

      {/* Right side: Form Container */}
      <div className="auth-form-side">
        <div className="auth-form-card">
          <h2 className="access-title" style={{ fontSize: 24, marginBottom: 8 }}>Create an Account</h2>
          <p className="access-subtitle" style={{ marginBottom: 32 }}>Sign up to get started with Balai Basics.</p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSignUp} className="auth-form">
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 8, color: 'var(--text-primary)' }}>Full Name</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  className="icon-padding"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={{ border: '1px solid var(--border-color)' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 8, color: 'var(--text-primary)' }}>Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  className="icon-padding"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ border: '1px solid var(--border-color)' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 8, color: 'var(--text-primary)' }}>Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  className="icon-padding"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ border: '1px solid var(--border-color)' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: 16, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
              <input type="checkbox" id="terms" style={{ width: 16, height: 16, accentColor: '#3E1F08' }} />
              <label htmlFor="terms" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                I agree to the <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Terms of Service</span> and <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Privacy Policy</span>.
              </label>
            </div>

            <button type="submit" className="btn-primary auth-submit" disabled={loading} style={{ backgroundColor: '#3E1F08', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              {loading ? 'Creating...' : 'Create Account'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="divider">
            <span>OR CONTINUE WITH</span>
          </div>

          <div className="social-buttons">
            <button className="btn-social">
              {/* Google SVG Placeholder */}
              <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
              Google
            </button>
            <button className="btn-social">
              {/* Apple SVG Placeholder */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="black"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.15 2.95.97 3.83 2.26-3.17 1.83-2.66 6.32.41 7.62-.7 1.76-1.55 3.32-2.89 3.13zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg>
              Apple
            </button>
          </div>

          <div style={{ textAlign: 'center', marginTop: 32, fontSize: 14, color: 'var(--text-secondary)' }}>
            Already have an account? <Link to="/user/signin" style={{ color: '#3E1F08', fontWeight: 600, textDecoration: 'none' }}>Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
