import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function SignUp() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validatePassword = (pass: string) => {
    const minLength = 8;
    const hasUpper = /[A-Z]/.test(pass);
    const hasLower = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(pass);
    return pass.length >= minLength && hasUpper && hasLower && hasNumber && hasSpecial;
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !fullName) { setError('Please fill in all fields'); return; }
    if (!agreedToTerms) { setError('Please agree to the Terms of Service'); return; }
    if (!validatePassword(password)) {
      setError('Password must be at least 8 characters long, contain uppercase, lowercase, number, and special character.');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName }
      }
    });

    if (signUpError) {
      setError(signUpError.message);
    } else {
      if (data.user) {
        await supabase.from('profiles').insert([
          { id: data.user.id, full_name: fullName, role: 'user' }
        ]);
      }
      alert('Registration successful! You can now log in to the mobile app.');
      navigate('/admin/signin');
    }
    setLoading(false);
  };

  return (
    <div className="bb-web-auth-wrapper">
      {/* Left side: Beautiful Furniture Image */}
      <div className="bb-web-auth-image-side">
        <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000" alt="Premium Furniture Layout" className="bb-web-auth-image" />
        <div className="bb-web-auth-overlay">
          <h2>Join Balai Basics</h2>
          <p>Discover premium furniture to elevate your home. Create an account to start shopping and managing your favorite pieces.</p>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="bb-web-auth-form-side">
        <div className="bb-web-auth-form-container">
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: '#3E1F08', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 24, fontWeight: 700, color: '#F5E0C0' }}>
              BB
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1A1A1A', marginBottom: 4 }}>Create Account</h1>
            <p style={{ color: '#6B7280', fontSize: 14 }}>Join Balai Basics today</p>
          </div>

          {error && (
            <div style={{ background: '#F8D7DA', color: '#DC3545', padding: '12px 16px', borderRadius: 8, marginBottom: 20, fontSize: 14, fontWeight: 500 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSignUp}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6, color: '#374151' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="John Doe"
                  style={{ width: '100%', padding: '12px 16px 12px 44px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none' }} />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6, color: '#374151' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com"
                  style={{ width: '100%', padding: '12px 16px 12px 44px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none' }} />
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6, color: '#374151' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                  style={{ width: '100%', padding: '12px 44px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none' }} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} tabIndex={-1}
                  style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#9CA3AF', cursor: 'pointer', padding: 0 }}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 24 }}>
              <input type="checkbox" id="terms" checked={agreedToTerms} onChange={e => setAgreedToTerms(e.target.checked)} 
                style={{ width: 16, height: 16, marginTop: 2, accentColor: '#3E1F08' }} />
              <label htmlFor="terms" style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.4, cursor: 'pointer', margin: 0 }}>
                I agree to the <span style={{ color: '#3E1F08', fontWeight: 600 }}>Terms of Service</span> and <span style={{ color: '#3E1F08', fontWeight: 600 }}>Privacy Policy</span>
              </label>
            </div>

            <button type="submit" disabled={loading}
              style={{ width: '100%', padding: 14, borderRadius: 10, background: '#3E1F08', color: 'white', border: 'none', fontSize: 16, fontWeight: 600, cursor: 'pointer', opacity: loading ? 0.6 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {loading ? (
                <div style={{ width: 20, height: 20, border: '3px solid rgba(255,255,255,0.3)', borderTopColor: '#FFF', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
              ) : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: '#6B7280' }}>
            Already have an account? <Link to="/admin/signin" style={{ color: '#3E1F08', fontWeight: 600, textDecoration: 'none' }}>Sign In</Link>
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
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
