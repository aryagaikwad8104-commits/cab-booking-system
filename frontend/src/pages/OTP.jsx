import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { KeyRound, ArrowRight } from 'lucide-react';

export default function OTP() {
  const navigate = useNavigate();
  const location = useLocation();
  const [otp, setOtp] = useState('');
  
  const email = location.state?.email || sessionStorage.getItem('userEmail') || 'your email';
  const mockOTP = location.state?.otp || '1234';

  const handleSubmit = (e) => {
    e.preventDefault();
    if(otp.length > 0) {
      navigate('/booking');
    }
  };

  return (
    <div className="screen-container" style={{ justifyContent: 'center' }}>
      <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', animation: 'slideRight 0.5s ease-out' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>Verify OTP</h2>
          <p style={{ color: '#555', marginTop: '8px' }}>We sent a code to {email}</p>
        </div>

        <div style={{ background: 'rgba(142, 197, 252, 0.2)', color: '#0056b3', padding: '12px', borderRadius: '8px', textAlign: 'center', fontSize: '0.95rem' }}>
          [Mock] Your OTP is: <strong style={{ letterSpacing: '2px', fontSize: '1.1rem' }}>{mockOTP}</strong>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center' }}>
          <div className="input-group" style={{ position: 'relative', width: '100%', maxWidth: '200px' }}>
            <KeyRound size={20} color="#888" style={{ position: 'absolute', margin: '14px', left: '16px' }} />
            <input 
              type="text" 
              maxLength={4}
              placeholder="0000" 
              required
              value={otp}
              onChange={e => setOtp(e.target.value)}
              style={{ width: '100%', padding: '14px 14px 14px 44px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.5)', fontSize: '1.25rem', textAlign: 'center', letterSpacing: '8px', transition: 'all 0.3s ease' }}
            />
          </div>
          
          <button type="submit" style={{ width: '100%', background: '#1d1d1f', color: '#fff', padding: '16px', borderRadius: '12px', fontSize: '1rem', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
            Verify & Proceed <ArrowRight size={18} />
          </button>
        </form>
      </div>
      <style>{`
        input:focus { background: rgba(255,255,255,0.8) !important; border-color: #8ec5fc !important; box-shadow: 0 0 0 4px rgba(142, 197, 252, 0.2); }
        button:hover { background: #333 !important; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        @keyframes slideRight {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
