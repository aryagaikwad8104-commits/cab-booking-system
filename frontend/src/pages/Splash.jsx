import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="screen-container" style={{ justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
      <div className="splash-content" style={{ textAlign: 'center', animation: 'fadeIn 2s ease-in-out' }}>
        <div style={{ background: 'rgba(255,255,255,0.4)', padding: '24px', borderRadius: '50%', display: 'inline-block', marginBottom: '20px', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.1)' }}>
          <Car size={64} color="#1d1d1f" />
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#1d1d1f', margin: 0 }}>Cabify</h1>
      </div>
      <div style={{ position: 'absolute', bottom: '40px', fontWeight: 500, color: '#555', letterSpacing: '1px', textTransform: 'lowercase', animation: 'fadeInUp 2s ease-in-out' }}>
        travel hustle free
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
