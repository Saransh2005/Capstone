import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import { schemesRouter } from './routes/schemes.js';
import { evaluateRouter } from './routes/evaluate.js';
import { partnersRouter } from './routes/partners.js';
import { assistantRouter } from './routes/assistant.js';
import { authRouter } from './routes/auth.js';
import { auditRouter } from './routes/audit.js';

import { Scheme } from './models/Scheme.js';
import { Partner } from './models/Partner.js';
import { INITIAL_SCHEMES } from './data/schemes.js';
import { INITIAL_PARTNERS } from './data/partners.js';
import { securityHeaders, createRateLimiter } from './middleware/security.js';
import { seedDatabase } from './services/seeder.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load root .env cleanly whether executed from repo root or server/
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/udyamsathi';
const ALLOWED_ORIGINS = (process.env.CORS_ORIGIN || 'http://localhost:3000,http://127.0.0.1:3000')
  .split(',')
  .map(o => o.trim());

// Security & Express Hardening
app.disable('x-powered-by');
app.use(securityHeaders);
app.use(cors({
  origin: (origin, cb) => {
    if (
      !origin ||
      ALLOWED_ORIGINS.includes(origin) ||
      origin.startsWith('http://localhost:') ||
      origin.startsWith('http://127.0.0.1:') ||
      origin.endsWith('.vercel.app')
    ) {
      return cb(null, true);
    }
    return cb(new Error('Origin blocked by CORS policy'));
  },
  credentials: true
}));
app.use(express.json({ limit: '5mb' }));

// Sliding-window API rate limiting
app.use('/api', createRateLimiter({ windowMs: 60_000, max: 300 }));
app.use('/api/auth/login', createRateLimiter({ windowMs: 5 * 60_000, max: 25 }));

// Connect to MongoDB with graceful fallback
async function connectMongoDB() {
  try {
    console.log(`Connecting to MongoDB at: ${MONGODB_URI}...`);
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000
    });
    console.log('MongoDB connection established successfully.');
    const seedResult = await seedDatabase({ forceReset: false });
    console.log(`Catalog synced in MongoDB: ${seedResult.totalSchemes} schemes, ${seedResult.totalPartners} partners.`);
  } catch (error) {
    console.warn('MongoDB connection note:', error.message);
    console.warn('Operating in High-Availability In-Memory Seed Mode.');
  }
}

// Mount Routes
app.use('/api/auth', authRouter);
app.use('/api/audit', auditRouter);
app.use('/api/schemes', schemesRouter);
app.use('/api/evaluate', evaluateRouter);
app.use('/api/partners', partnersRouter);
app.use('/api/assistant', assistantRouter);

// Health & System Info (live DB counts when MongoDB is connected)
app.get('/api/health', async (_req, res) => {
  const isDbReady = mongoose.connection.readyState === 1;
  let schemeCount = INITIAL_SCHEMES.length;
  let partnerCount = INITIAL_PARTNERS.length;

  if (isDbReady) {
    try {
      [schemeCount, partnerCount] = await Promise.all([
        Scheme.countDocuments(),
        Partner.countDocuments()
      ]);
    } catch {
      // keep fallback counts
    }
  }

  res.json({
    status: 'online',
    system: 'UdyamSathi SIH26092 Backend API',
    mongoConnected: isDbReady,
    mode: isDbReady ? 'mongodb' : 'high-availability-seed',
    databaseName: isDbReady ? mongoose.connection.name : null,
    schemeCount,
    partnerCount,
    dpdpCompliant: true,
    zeroAadhaar: true,
    timestamp: new Date().toISOString()
  });
});

// Root manifest
app.get('/', (_req, res) => {
  res.json({
    name: 'UdyamSathi MERN Backend API',
    description: 'AI-Powered Government Scheme Matching & Application Readiness (SIH26092)',
    endpoints: [
      '/api/health',
      '/api/auth/login (POST)',
      '/api/schemes',
      '/api/partners',
      '/api/evaluate (POST)',
      '/api/assistant/chat (POST)',
      '/api/audit (Admin Bearer Auth)'
    ]
  });
});

// Structured 404 & Error Handlers
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found' });
});

app.use((err, _req, res, _next) => {
  console.error('Unhandled server error:', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

let serverInstance = null;
connectMongoDB().then(() => {
  serverInstance = app.listen(PORT, () => {
    console.log(`UdyamSathi Express Backend listening on http://localhost:${PORT}`);
  });
});

// Graceful shutdown
async function shutdown(signal) {
  console.log(`\nReceived ${signal}. Closing HTTP server and MongoDB cleanly...`);
  if (serverInstance) {
    await new Promise(resolve => serverInstance.close(resolve));
  }
  if (mongoose.connection.readyState === 1) {
    await mongoose.disconnect();
  }
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
