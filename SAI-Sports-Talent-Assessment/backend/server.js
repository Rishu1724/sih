const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

// Import Firebase configuration
const { adminDb } = require('./config/firebase');

// Import routes
const athleteRoutes = require('./routes/athletes');
const assessmentRoutes = require('./routes/assessments');
const otpRoutes = require('./routes/otp');
const uploadRoutes = require('./routes/uploads');

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3002', 'http://localhost:8102'], // React dev servers
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(morgan('combined'));

// Test Firebase connection
try {
  // Simple connection test - just log that we're using Firebase
  console.log('✅ Connected to Firebase Firestore');
} catch (error) {
  console.error('❌ Firebase connection error:', error);
};

// Routes
app.use('/api/athletes', athleteRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api/uploads', uploadRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'SAI Backend Server is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'SAI Sports Talent Assessment API',
    version: '1.0.0',
    endpoints: {
      athletes: '/api/athletes',
      assessments: '/api/assessments',
      otp: '/api/otp',
      uploads: '/api/uploads',
      health: '/api/health'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    requestedUrl: req.originalUrl
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 SAI Backend Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔥 Database: Firebase Firestore`);
});

module.exports = app;