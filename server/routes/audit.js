import express from 'express';
import mongoose from 'mongoose';
import { Scheme } from '../models/Scheme.js';
import { Partner } from '../models/Partner.js';
import { EvaluationTelemetry } from '../models/EvaluationTelemetry.js';
import { requireAdmin } from '../middleware/security.js';
import { getRecentAuditLogs } from '../services/auditService.js';
import { seedDatabase } from '../services/seeder.js';

export const auditRouter = express.Router();

/**
 * GET /api/audit
 * Returns persistent audit logs + MongoDB collection telemetry (Zero-PII).
 */
auditRouter.get('/', requireAdmin, async (_req, res) => {
  try {
    const isDbReady = mongoose.connection.readyState === 1;
    const logs = await getRecentAuditLogs(50);

    let metrics = {
      mongoConnected: isDbReady,
      dbName: isDbReady ? mongoose.connection.name : null,
      schemesInDb: null,
      partnersInDb: null,
      evaluationsLogged: null,
      topStates: []
    };

    if (isDbReady) {
      const [schemesInDb, partnersInDb, evaluationsLogged, topStates] = await Promise.all([
        Scheme.countDocuments(),
        Partner.countDocuments(),
        EvaluationTelemetry.countDocuments(),
        EvaluationTelemetry.aggregate([
          { $group: { _id: '$state', count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 5 }
        ])
      ]);
      metrics = {
        ...metrics,
        schemesInDb,
        partnersInDb,
        evaluationsLogged,
        topStates: topStates.map(s => ({ state: s._id || 'All India', count: s.count }))
      };
    }

    return res.json({ success: true, metrics, logs });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * POST /api/audit/reset-seed
 * Restores official Central, UP & Punjab schemes and partners in MongoDB.
 */
auditRouter.post('/reset-seed', requireAdmin, async (_req, res) => {
  try {
    const isDbReady = mongoose.connection.readyState === 1;
    if (isDbReady) {
      await seedDatabase({ forceReset: true });
      const [schemes, partners] = await Promise.all([
        Scheme.find().select('-_id -__v').lean(),
        Partner.find().select('-_id -__v').lean()
      ]);
      return res.json({
        success: true,
        persistedToMongo: true,
        schemes,
        partners
      });
    }
    return res.json({ success: true, persistedToMongo: false });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});
