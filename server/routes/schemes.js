import express from 'express';
import mongoose from 'mongoose';
import { Scheme } from '../models/Scheme.js';
import { INITIAL_SCHEMES } from '../data/schemes.js';
import { requireAdmin } from '../middleware/security.js';
import { recordAudit } from '../services/auditService.js';

export const schemesRouter = express.Router();

// Runtime store for High-Availability fallback when MongoDB isn't active
let runtimeSchemes = [...INITIAL_SCHEMES];

const isDbReady = () => mongoose.connection.readyState === 1;

// GET all schemes
schemesRouter.get('/', async (_req, res) => {
  try {
    if (isDbReady()) {
      const dbSchemes = await Scheme.find().select('-_id -__v').lean();
      if (dbSchemes && dbSchemes.length > 0) {
        return res.json({ success: true, count: dbSchemes.length, source: 'mongodb', data: dbSchemes });
      }
    }
    return res.json({ success: true, count: runtimeSchemes.length, source: 'fallback', data: runtimeSchemes });
  } catch (error) {
    return res.json({ success: true, count: runtimeSchemes.length, source: 'fallback', data: runtimeSchemes });
  }
});

// GET scheme by ID
schemesRouter.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let scheme = isDbReady() ? await Scheme.findOne({ id }).select('-_id -__v').lean() : null;
    if (!scheme) {
      scheme = runtimeSchemes.find(s => s.id === id);
    }
    if (!scheme) {
      return res.status(404).json({ success: false, message: 'Scheme not found' });
    }
    return res.json({ success: true, data: scheme });
  } catch (error) {
    const scheme = runtimeSchemes.find(s => s.id === req.params.id);
    if (scheme) return res.json({ success: true, data: scheme });
    return res.status(500).json({ success: false, message: error.message });
  }
});

// POST bulk upsert schemes (Admin protected)
schemesRouter.post('/bulk', requireAdmin, async (req, res) => {
  try {
    const incoming = req.body.schemes;
    if (!Array.isArray(incoming)) {
      return res.status(400).json({ success: false, message: 'schemes array is required' });
    }

    const validIncoming = incoming.filter(s => s && s.id && s.name);

    const map = new Map(runtimeSchemes.map(s => [s.id, s]));
    for (const s of validIncoming) {
      map.set(s.id, s);
    }
    runtimeSchemes = Array.from(map.values());

    if (isDbReady()) {
      const ops = validIncoming.map(s => {
        const clean = { ...s };
        delete clean._id;
        delete clean.__v;
        return {
          updateOne: {
            filter: { id: clean.id },
            update: { $set: clean },
            upsert: true
          }
        };
      });
      if (ops.length > 0) {
        await Scheme.bulkWrite(ops);
      }
    }

    await recordAudit({
      action: 'SCHEME_BULK_IMPORT',
      actor: req.adminUser?.actor || 'Admin Officer',
      entityType: 'scheme',
      count: validIncoming.length,
      summary: `Bulk synced ${validIncoming.length} schemes from Excel/Admin`
    });

    const latestData = isDbReady()
      ? await Scheme.find().select('-_id -__v').lean()
      : runtimeSchemes;

    return res.json({
      success: true,
      count: latestData.length,
      persistedToMongo: isDbReady(),
      data: latestData
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// POST new or upsert single scheme (Admin protected)
schemesRouter.post('/', requireAdmin, async (req, res) => {
  try {
    const schemeData = { ...req.body };
    delete schemeData._id;
    delete schemeData.__v;

    if (!schemeData.id || !schemeData.name) {
      return res.status(400).json({ success: false, message: 'id and name are required' });
    }

    const idx = runtimeSchemes.findIndex(s => s.id === schemeData.id);
    if (idx >= 0) {
      runtimeSchemes[idx] = schemeData;
    } else {
      runtimeSchemes.unshift(schemeData);
    }

    if (isDbReady()) {
      await Scheme.findOneAndUpdate({ id: schemeData.id }, schemeData, { upsert: true, new: true });
    }

    await recordAudit({
      action: 'SCHEME_UPSERT',
      actor: req.adminUser?.actor || 'Admin Officer',
      entityType: 'scheme',
      entityId: schemeData.id,
      summary: `${idx >= 0 ? 'Updated' : 'Created'} scheme "${schemeData.name}"`
    });

    return res.status(201).json({
      success: true,
      persistedToMongo: isDbReady(),
      message: 'Scheme saved',
      data: schemeData
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT update scheme (Admin protected)
schemesRouter.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const cleanBody = { ...req.body };
    delete cleanBody._id;
    delete cleanBody.__v;

    const idx = runtimeSchemes.findIndex(s => s.id === id);
    if (idx >= 0) {
      runtimeSchemes[idx] = { ...runtimeSchemes[idx], ...cleanBody };
    }

    let savedDoc = runtimeSchemes[idx] || cleanBody;
    if (isDbReady()) {
      const updated = await Scheme.findOneAndUpdate({ id }, cleanBody, { new: true, upsert: true });
      savedDoc = updated.toJSON();
    }

    await recordAudit({
      action: 'SCHEME_UPSERT',
      actor: req.adminUser?.actor || 'Admin Officer',
      entityType: 'scheme',
      entityId: id,
      summary: `Updated scheme "${savedDoc?.name || id}"`
    });

    return res.json({ success: true, persistedToMongo: isDbReady(), message: 'Scheme updated', data: savedDoc });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE scheme (Admin protected)
schemesRouter.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    runtimeSchemes = runtimeSchemes.filter(s => s.id !== id);
    if (isDbReady()) {
      await Scheme.findOneAndDelete({ id });
    }

    await recordAudit({
      action: 'SCHEME_DELETE',
      actor: req.adminUser?.actor || 'Admin Officer',
      entityType: 'scheme',
      entityId: id,
      summary: `Removed scheme "${id}" from catalog`
    });

    return res.json({ success: true, persistedToMongo: isDbReady(), message: 'Scheme deleted', id });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});
