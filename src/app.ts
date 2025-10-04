import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { bynderRoutes } from './routes/bynderRoutes';
import { authRoutes } from './routes/authRoutes';
import { mockRoutes } from './routes/mockRoutes';
console.log('🔧 Mock routes imported:', typeof mockRoutes);
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFoundHandler';
import { AuthMiddleware } from './middleware/authMiddleware';

// Load environment variables
dotenv.config();

// Debug environment variables
console.log('🔧 Environment variables loaded:');
console.log('  - USE_MOCK:', process.env.USE_MOCK);
console.log('  - NODE_ENV:', process.env.NODE_ENV);

const app = express();
const PORT = process.env.PORT || 3000;
const authMiddleware = new AuthMiddleware();

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
  credentials: true
}));

// Logging middleware
app.use(morgan('combined'));

// JSON parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Expired states cleanup middleware
app.use(authMiddleware.cleanupStates);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API routes
app.use('/auth', authRoutes);
app.use('/api/bynder', authMiddleware.optionalAuth, bynderRoutes);

// Mock routes (only available in development/mock mode)
console.log('🔧 Checking mock routes condition:');
console.log('  - USE_MOCK:', process.env.USE_MOCK);
console.log('  - NODE_ENV:', process.env.NODE_ENV);
console.log('  - Condition result:', process.env.USE_MOCK === 'true' || process.env.NODE_ENV === 'development');

if (process.env.USE_MOCK === 'true' || process.env.NODE_ENV === 'development') {
  console.log('🔧 Loading mock routes...');
  app.use('/mock', mockRoutes);
  console.log('✅ Mock routes loaded successfully');
} else {
  console.log('❌ Mock routes not loaded - condition not met');
}

// Error handling middleware
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔗 Bynder API: http://localhost:${PORT}/api/bynder`);
  console.log(`🔐 Auth Login: http://localhost:${PORT}/auth/login`);
  console.log(`🔄 Auth Callback: http://localhost:${PORT}/auth/callback`);
  
  // Show mock mode information
  if (process.env.USE_MOCK === 'true' || process.env.NODE_ENV === 'development') {
    console.log(`🔧 Mock Mode: ENABLED`);
    console.log(`🎭 Mock Auth: http://localhost:${PORT}/mock-auth`);
    console.log(`📈 Mock Stats: http://localhost:${PORT}/mock/stats`);
  }
});

export default app;
