const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory storage (instead of MongoDB)
let users = [];
let serviceTimes = [];
let returnVisits = [];
let bibleStudies = [];
let userIdCounter = 1;

// Auth routes without database
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const newUser = {
    id: userIdCounter++,
    name,
    email,
    password, // In real app, hash this!
    monthlyGoal: { hours: 10, placements: 20, visits: 5 }
  };
  
  users.push(newUser);
  
  res.json({
    _id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    monthlyGoal: newUser.monthlyGoal
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({
      _id: user.id,
      name: user.name,
      email: user.email,
      monthlyGoal: user.monthlyGoal
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

// Service time routes
app.get('/api/service', (req, res) => {
  res.json(serviceTimes);
});

app.post('/api/service', (req, res) => {
  const entry = { id: Date.now(), ...req.body };
  serviceTimes.push(entry);
  res.json(entry);
});

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is running with memory storage!' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} (Memory Storage)`);
});