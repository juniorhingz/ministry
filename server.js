const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// Simple login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  res.json({
    _id: '1',
    name: 'Test User',
    email: email,
    monthlyGoal: { hours: 10, placements: 20, visits: 5 }
  });
});

// Simple register
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  res.json({
    _id: '1', 
    name: name,
    email: email,
    monthlyGoal: { hours: 10, placements: 20, visits: 5 }
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`✅ Test at: http://localhost:5000/api/test`);
});