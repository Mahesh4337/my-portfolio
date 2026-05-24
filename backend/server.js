/**
 * PORTFOLIO BACKEND SERVER
 * Technology: Node.js + Express
 * Database: MongoDB (via Mongoose)
 * 
 * HOW TO RUN:
 *   1. npm install
 *   2. Create .env file (see .env.example)
 *   3. npm run dev
 */

// --- Load environment variables from .env file FIRST ---
require('dotenv').config();

// --- Import required packages ---
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

// --- Import route files ---
const contactRoutes = require('./routes/contact');
const projectRoutes = require('./routes/projects');

// --- Create Express app ---
const app = express();

// ============================================================
// SECURITY MIDDLEWARE
// ============================================================

// helmet() adds security headers to all responses
app.use(helmet());

// CORS: allows your frontend to talk to this backend
// Replace the origin URL with your actual Vercel frontend URL
const corsOptions = {
  origin: [
    'http://localhost:3000',        // Local dev frontend (React)
    'http://127.0.0.1:5500',        // Live Server (VS Code)
    'http://localhost:5500',
    process.env.FRONTEND_URL || '*' // Your Vercel URL (set in .env)
  ],
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true,
};
app.use(cors(corsOptions));

// Rate limiting: prevents spam — max 100 requests per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { success: false, message: 'Too many requests, please try again later.' },
});
app.use('/api/', limiter);

// Stricter rate limit on contact form: max 5 submissions per hour
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: { success: false, message: 'Too many messages sent. Please wait an hour.' },
});

// ============================================================
// GENERAL MIDDLEWARE
// ============================================================

// Parse JSON request bodies (so we can read req.body)
app.use(express.json({ limit: '10kb' }));

// Parse URL-encoded bodies (for HTML form submissions)
app.use(express.urlencoded({ extended: true }));

// Morgan: logs every HTTP request to terminal (helps with debugging)
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev')); // Colored, compact format
} else {
  app.use(morgan('combined')); // More detailed format for production
}

// ============================================================
// DATABASE CONNECTION
// ============================================================
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // These options prevent deprecation warnings
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    // Exit the process if DB connection fails
    process.exit(1);
  }
};

// Connect to database
connectDB();

// ============================================================
// ROUTES
// ============================================================

// Health check route — test if the server is running
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 Portfolio API is running!',
    version: '1.0.0',
    endpoints: {
      contact: 'POST /api/contact',
      projects: 'GET /api/projects',
      health: 'GET /api/health',
    },
  });
});

// API health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    uptime: Math.floor(process.uptime()) + ' seconds',
    timestamp: new Date().toISOString(),
  });
});

// Apply rate limiter specifically to contact route
app.use('/api/contact', contactLimiter);

// Mount route handlers
app.use('/api/contact', contactRoutes);   // Contact form messages
app.use('/api/projects', projectRoutes);  // Project data

// ============================================================
// ERROR HANDLING
// ============================================================

// 404 — Route not found
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// Global error handler — catches all thrown errors
app.use((err, req, res, next) => {
  console.error('💥 Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    // Only show stack trace in development, not in production
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// ============================================================
// START SERVER
// ============================================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`📡 Listening on: http://localhost:${PORT}`);
  console.log(`🌐 API endpoint: http://localhost:${PORT}/api`);
  console.log(`\nPress Ctrl+C to stop\n`);
});

// Handle unhandled promise rejections (extra safety net)
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
