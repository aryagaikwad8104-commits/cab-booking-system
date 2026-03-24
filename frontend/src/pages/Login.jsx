import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, User, Lock, ArrowRight } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    sessionStorage.setItem('userName', formData.name);
    sessionStorage.setItem('userEmail', formData.email);
    const mockOTP = '1234';
    navigate('/otp', { state: { email: formData.email, otp: mockOTP } });
  };

  return (
    <div className="screen-container" style={{ justifyContent: 'center' }}>
      <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', animation: 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>Welcome</h2>
          <p style={{ color: '#555', marginTop: '8px' }}>Log in to continue</p>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="input-group">
            <User size={20} color="#888" style={{ position: 'absolute', margin: '14px' }} />
            <input 
              type="text" 
              placeholder="Full Name" 
              required
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              style={{ width: '100%', padding: '14px 14px 14px 44px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.5)', fontSize: '1rem', transition: 'all 0.3s ease' }}
            />
          </div>
          <div className="input-group">
            <Mail size={20} color="#888" style={{ position: 'absolute', margin: '14px' }} />
            <input 
              type="email" 
              placeholder="Email Address" 
              required
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              style={{ width: '100%', padding: '14px 14px 14px 44px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.5)', fontSize: '1rem', transition: 'all 0.3s ease' }}
            />
          </div>
          <div className="input-group">
            <Lock size={20} color="#888" style={{ position: 'absolute', margin: '14px' }} />
            <input 
              type="password" 
              placeholder="Password" 
              required
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
              style={{ width: '100%', padding: '14px 14px 14px 44px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.5)', fontSize: '1rem', transition: 'all 0.3s ease' }}
            />
          </div>
          
          <button type="submit" style={{ background: '#1d1d1f', color: '#fff', padding: '16px', borderRadius: '12px', fontSize: '1rem', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            Continue <ArrowRight size={18} />
          </button>
        </form>
      </div>
      <style>{`
        .input-group { position: relative; }
        input:focus { background: rgba(255,255,255,0.8) !important; border-color: #8ec5fc !important; box-shadow: 0 0 0 4px rgba(142, 197, 252, 0.2); }
        button:hover { background: #333 !important; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
