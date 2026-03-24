import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Bike, CarFront, MessageSquare } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function Booking() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ from: '', to: '' });
  const [vehicle, setVehicle] = useState('4seater');
  const [bookingStatus, setBookingStatus] = useState('idle');
  const userName = sessionStorage.getItem('userName') || 'User';

  const handleBook = (e) => {
    e.preventDefault();
    if (!formData.from || !formData.to) return;
    
    setBookingStatus('booking');
    
    setTimeout(() => {
      const driverData = {
        carNumber: vehicle === 'bike' ? 'MH-12-BK-9999' : 'MH-12-CB-8888',
        arrivingTime: '4 mins',
        driverName: vehicle === 'bike' ? 'Ramesh' : 'Suresh',
        price: vehicle === 'bike' ? '₹45' : '₹120',
        vehicleType: vehicle === 'bike' ? 'Bike' : '4 Seater'
      };
      
      navigate('/confirmation', { state: { driverInfo: driverData, from: formData.from, to: formData.to } });
    }, 1500);
  };

  const getPrice = () => {
    return vehicle === 'bike' ? '₹45' : '₹120';
  };

  return (
    <div className="screen-container" style={{ position: 'relative', animation: 'fadeIn 0.5s ease' }}>
      
      {/* Top Right User Profile */}
      <div style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', padding: '8px 16px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', zIndex: 1000, border: '1px solid rgba(255,255,255,0.5)' }}>
        <div style={{ width: '8px', height: '8px', background: '#34C759', borderRadius: '50%' }}></div>
        <span style={{ fontWeight: 600, fontSize: '0.85rem', color: '#1d1d1f' }}>{userName} logged in</span>
      </div>

      <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginTop: '20px', marginBottom: '20px', color: '#1d1d1f' }}>Book your Ride</h2>
      
      {/* Interactive Map */}
      <div className="glass-panel" style={{ 
        flex: 1, minHeight: '220px', maxHeight: '350px', marginBottom: '20px', 
        borderRadius: '24px', overflow: 'hidden', position: 'relative',
        border: '2px solid rgba(255,255,255,0.4)', padding: 0
      }}>
        <MapContainer center={[19.0760, 72.8777]} zoom={13} style={{ height: '100%', width: '100%', minHeight: '220px' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[19.0760, 72.8777]}>
            <Popup>
              Mumbai <br /> Default Location.
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Location Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', position: 'relative' }}>
          <div style={{ position:'absolute', left:'24px', top:'24px', bottom:'24px', width:'2px', background:'rgba(255,255,255,0.6)', zIndex: 0 }} />
          
          <div className="input-group" style={{ zIndex: 1 }}>
            <div style={{ position: 'absolute', margin: '14px', background: '#fff', borderRadius: '50%', padding: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px' }}>
              <MapPin size={16} color="#1d1d1f" fill="#1d1d1f" />
            </div>
            <input 
              type="text" 
              placeholder="Current Location" 
              value={formData.from}
              onChange={e => setFormData({...formData, from: e.target.value})}
              style={{ width: '100%', padding: '14px 14px 14px 50px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.8)', background: 'rgba(255,255,255,0.6)', fontSize: '1rem', transition: 'all 0.3s ease' }}
            />
          </div>
          <div className="input-group" style={{ zIndex: 1 }}>
             <div style={{ position: 'absolute', margin: '14px', background: '#fff', borderRadius: '50%', padding: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px' }}>
              <Navigation size={14} color="#e0c3fc" fill="#e0c3fc" style={{ transform: 'rotate(45deg)' }} />
            </div>
            <input 
              type="text" 
              placeholder="Where to?" 
              value={formData.to}
              onChange={e => setFormData({...formData, to: e.target.value})}
              style={{ width: '100%', padding: '14px 14px 14px 50px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.8)', background: 'rgba(255,255,255,0.6)', fontSize: '1rem', transition: 'all 0.3s ease' }}
            />
          </div>
        </div>

        {/* Vehicle Selection */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <div 
            onClick={() => setVehicle('bike')}
            style={{ 
              flex: 1, padding: '16px', borderRadius: '16px', cursor: 'pointer',
              background: vehicle === 'bike' ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)',
              border: vehicle === 'bike' ? '2px solid rgba(255,255,255,1)' : '2px solid transparent',
              boxShadow: vehicle === 'bike' ? '0 4px 12px rgba(0,0,0,0.05)' : 'none',
              transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px'
            }}>
            <Bike size={32} color={vehicle === 'bike' ? '#1d1d1f' : '#666'} />
            <span style={{ fontWeight: 600, fontSize: '0.95rem', color: vehicle === 'bike' ? '#1d1d1f' : '#666' }}>Bike</span>
          </div>
          <div 
            onClick={() => setVehicle('4seater')}
            style={{ 
              flex: 1, padding: '16px', borderRadius: '16px', cursor: 'pointer',
              background: vehicle === '4seater' ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)',
              border: vehicle === '4seater' ? '2px solid rgba(255,255,255,1)' : '2px solid transparent',
              boxShadow: vehicle === '4seater' ? '0 4px 12px rgba(0,0,0,0.05)' : 'none',
              transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px'
            }}>
            <CarFront size={32} color={vehicle === '4seater' ? '#1d1d1f' : '#666'} />
            <span style={{ fontWeight: 600, fontSize: '0.95rem', color: vehicle === '4seater' ? '#1d1d1f' : '#666' }}>4 Seater</span>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleBook}
          disabled={bookingStatus === 'booking' || !formData.from || !formData.to}
          style={{ 
            background: '#1d1d1f', color: '#fff', padding: '18px', borderRadius: '14px', 
            fontSize: '1.05rem', fontWeight: 600, display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
            opacity: (!formData.from || !formData.to) ? 0.7 : 1, transition: 'all 0.3s'
          }}>
          <span>{bookingStatus === 'booking' ? 'Confirming...' : 'Book Cab'}</span>
          {bookingStatus !== 'booking' && <span>{getPrice()}</span>}
        </button>
      </div>

      <style>{`
        input:focus { background: rgba(255,255,255,0.9) !important; border-color: #fff !important; box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.3); }
        button:not(:disabled):hover { background: #333 !important; transform: translateY(-2px); box-shadow: 0 4px 16px rgba(0,0,0,0.15); }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
