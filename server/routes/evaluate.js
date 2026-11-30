import express from 'express';
import mongoose from 'mongoose';
import { Scheme } from '../models/Scheme.js';
import { EvaluationTelemetry } from '../models/EvaluationTelemetry.js';
import { INITIAL_SCHEMES } from '../data/schemes.js';
import { evaluateAllSchemes } from '../services/ruleEngine.js';

export const evaluateRouter = express.Router();

// POST /api/evaluate: Run deterministic rule engine on a user profile + log zero-PII aggregate telemetry
evaluateRouter.post('/', async (req, res) => {
  try {
    const userProfile = req.body.profile || req.body || {};

    let schemesToEval = INITIAL_SCHEMES;
    const isDbReady = mongoose.connection.readyState === 1;
    if (isDbReady) {
      const dbSchemes = await Scheme.find({ is_published: { $ne: false } }).select('-_id -__v').lean();
      if (dbSchemes && dbSchemes.length > 0) {
        schemesToEval = dbSchemes;
      }
    }

    const evaluations = evaluateAllSchemes(schemesToEval, userProfile);

    const stats = {
      total: evaluations.length,
      eligible: evaluations.filter(e => e.status === 'likely_eligible').length,
      partiallyEligible: evaluations.filter(e => e.status === 'partially_matched').length,
      notEligible: evaluations.filter(e => e.status === 'not_eligible').length
    };

    // Non-blocking DPDP-safe aggregate telemetry (zero PII stored)
    if (isDbReady) {
      EvaluationTelemetry.create({
        state: userProfile.state || 'All India',
        sector: userProfile.sector || 'unknown',
        social_category: userProfile.social_category || 'unknown',
        business_stage: userProfile.business_stage || 'unknown',
        eligibleCount: stats.eligible,
        partialCount: stats.partiallyEligible,
        totalEvaluated: stats.total
      }).catch(() => {});
    }

    return res.json({
      success: true,
      source: isDbReady ? 'mongodb' : 'fallback',
      stats,
      evaluations,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});
