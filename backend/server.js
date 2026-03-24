require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Mock DB for OTPs
const otps = new Map();

// Authentication
app.post('/api/auth/login', (req, res) => {
  const { name, email, password } = req.body;
  
  if (!email || !name) {
    return res.status(400).json({ error: 'Name and Email are required.' });
  }

  // Generate a mock OTP (e.g., 1234)
  const otp = '1234';
  otps.set(email, otp);
  
  console.log(`Generated OTP for ${email}: ${otp}`);
  return res.json({ message: 'OTP sent successfully', email });
});

app.post('/api/auth/verify', (req, res) => {
  const { email, otp } = req.body;
  if (otps.get(email) === otp) {
    otps.delete(email); // OTP is one-time use
    return res.json({ message: 'Login successful', token: 'mock-jwt-token-123' });
  }
  return res.status(401).json({ error: 'Invalid OTP' });
});

// Cabs
app.get('/api/cabs', (req, res) => {
  const cabs = [
    { id: 1, type: 'Bike', basePrice: 20, pricePerKm: 5 },
    { id: 2, type: '4 Seater', basePrice: 50, pricePerKm: 12 }
  ];
  return res.json(cabs);
});

// Bookings
app.post('/api/bookings', (req, res) => {
  const { from, to, cabId } = req.body;
  
  // Create mock driver details
  const driver = {
    carNumber: cabId === 1 ? 'BK-1234' : 'CB-9876',
    arrivingTime: '5 mins',
    driverName: 'John Doe'
  };

  return res.json({
    message: 'Booking confirmed!',
    driver
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
