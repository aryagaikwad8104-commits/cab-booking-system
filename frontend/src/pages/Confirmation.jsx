import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, Car, User, Clock, ArrowLeft } from 'lucide-react';

export default function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const driverInfo = location.state?.driverInfo;
  const userName = sessionStorage.getItem('userName') || 'User';

  if (!driverInfo) {
    return (
      <div className="screen-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <p>No valid booking details found.</p>
        <button onClick={() => navigate('/booking')} style={{ background: '#1d1d1f', color: '#fff', padding: '12px 24px', borderRadius: '12px', marginTop: '16px' }}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="screen-container" style={{ position: 'relative' }}>
      {/* Top Right User Profile */}
      <div style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', padding: '8px 16px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', zIndex: 1000, border: '1px solid rgba(255,255,255,0.5)' }}>
        <div style={{ width: '8px', height: '8px', background: '#34C759', borderRadius: '50%' }}></div>
        <span style={{ fontWeight: 600, fontSize: '0.85rem', color: '#1d1d1f' }}>{userName} logged in</span>
      </div>

      <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginTop: '20px', marginBottom: '20px', color: '#1d1d1f', paddingLeft: '8px' }}>Ride Confirmed!</h2>

      <div className="glass-panel" style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: '20px', animation: 'scaleUp 0.5s ease' }}>
        
        <div style={{ background: '#34C759', margin: '0 auto', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 8px 24px rgba(52, 199, 89, 0.4)' }}>
          <CheckCircle2 color="white" size={32} />
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.4rem', margin: '8px 0', fontWeight: 700 }}>Hey! Your cab is booked.</h3>
          <p style={{ color: '#555', margin: 0 }}>Driver is on the way.</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.5)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', border: '1px solid rgba(255,255,255,0.6)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <User size={20} color="#666" />
            <div>
              <div style={{ fontSize: '0.85rem', color: '#666', fontWeight: 500 }}>Driver</div>
              <div style={{ fontWeight: 600, color: '#1d1d1f' }}>{driverInfo.driverName}</div>
            </div>
          </div>
          
          <div style={{ height: '1px', background: 'rgba(0,0,0,0.05)' }}></div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Car size={20} color="#666" />
            <div>
              <div style={{ fontSize: '0.85rem', color: '#666', fontWeight: 500 }}>Vehicle details ({driverInfo.vehicleType})</div>
              <div style={{ fontWeight: 600, color: '#1d1d1f', letterSpacing: '1px' }}>{driverInfo.carNumber}</div>
            </div>
          </div>

          <div style={{ height: '1px', background: 'rgba(0,0,0,0.05)' }}></div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Clock size={20} color="#666" />
            <div>
              <div style={{ fontSize: '0.85rem', color: '#666', fontWeight: 500 }}>Arriving in</div>
              <div style={{ fontWeight: 600, color: '#1d1d1f' }}>{driverInfo.arrivingTime}</div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => navigate('/booking')}
          style={{ 
            background: 'rgba(29, 29, 31, 0.1)', color: '#1d1d1f', padding: '16px', borderRadius: '14px', 
            fontSize: '1rem', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px',
            marginTop: '8px', transition: 'all 0.3s ease'
          }}>
          <ArrowLeft size={18} /> Book another ride
        </button>

      </div>

      <style>{`
        button:hover { background: rgba(29, 29, 31, 0.2) !important; transform: translateY(-2px); }
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
