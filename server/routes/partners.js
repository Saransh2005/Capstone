import express from 'express';
import mongoose from 'mongoose';
import { Partner } from '../models/Partner.js';
import { INITIAL_PARTNERS } from '../data/partners.js';
import { requireAdmin } from '../middleware/security.js';
import { recordAudit } from '../services/auditService.js';

export const partnersRouter = express.Router();

let runtimePartners = [...INITIAL_PARTNERS];
const isDbReady = () => mongoose.connection.readyState === 1;

// GET all partners with optional filtering
partnersRouter.get('/', async (req, res) => {
  try {
    const { state, district, type, scheme } = req.query;
    const query = {};
    if (state && state !== 'all') query.state = state;
    if (district && district !== 'all') query.district = district;
    if (type && type !== 'all') query.type = type;
    if (scheme && scheme !== 'all') query.schemes_handled = scheme;

    if (isDbReady()) {
      const dbPartners = await Partner.find(query).select('-_id -__v').lean();
      return res.json({ success: true, count: dbPartners.length, source: 'mongodb', data: dbPartners });
    }

    const partners = runtimePartners.filter(p => {
      if (state && state !== 'all' && p.state.toLowerCase() !== state.toLowerCase()) return false;
      if (district && district !== 'all' && p.district.toLowerCase() !== district.toLowerCase()) return false;
      if (type && type !== 'all' && p.type.toLowerCase() !== type.toLowerCase()) return false;
      if (scheme && scheme !== 'all' && !p.schemes_handled?.includes(scheme)) return false;
      return true;
    });

    return res.json({ success: true, count: partners.length, source: 'fallback', data: partners });
  } catch (error) {
    return res.json({ success: true, count: runtimePartners.length, source: 'fallback', data: runtimePartners });
  }
});

// POST bulk upsert partners (Admin protected)
partnersRouter.post('/bulk', requireAdmin, async (req, res) => {
  try {
    const incoming = req.body.partners;
    if (!Array.isArray(incoming)) {
      return res.status(400).json({ success: false, message: 'partners array is required' });
    }

    const validIncoming = incoming.filter(p => p && p.id && p.name);

    const map = new Map(runtimePartners.map(p => [p.id, p]));
    for (const p of validIncoming) {
      map.set(p.id, p);
    }
    runtimePartners = Array.from(map.values());

    if (isDbReady()) {
      const ops = validIncoming.map(p => {
        const clean = { ...p };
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
        await Partner.bulkWrite(ops);
      }
    }

    await recordAudit({
      action: 'PARTNER_BULK_IMPORT',
      actor: req.adminUser?.actor || 'Admin Officer',
      entityType: 'partner',
      count: validIncoming.length,
      summary: `Bulk synced ${validIncoming.length} partner offices from Excel/Admin`
    });

    const latestData = isDbReady()
      ? await Partner.find().select('-_id -__v').lean()
      : runtimePartners;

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

// POST single partner (Admin protected)
partnersRouter.post('/', requireAdmin, async (req, res) => {
  try {
    const partnerData = { ...req.body };
    delete partnerData._id;
    delete partnerData.__v;

    if (!partnerData.id || !partnerData.name) {
      return res.status(400).json({ success: false, message: 'id and name are required' });
    }

    const idx = runtimePartners.findIndex(p => p.id === partnerData.id);
    if (idx >= 0) {
      runtimePartners[idx] = partnerData;
    } else {
      runtimePartners.push(partnerData);
    }

    if (isDbReady()) {
      await Partner.findOneAndUpdate({ id: partnerData.id }, partnerData, { upsert: true, new: true });
    }

    await recordAudit({
      action: 'PARTNER_UPSERT',
      actor: req.adminUser?.actor || 'Admin Officer',
      entityType: 'partner',
      entityId: partnerData.id,
      summary: `${idx >= 0 ? 'Updated' : 'Added'} partner "${partnerData.name}"`
    });

    return res.status(201).json({ success: true, persistedToMongo: isDbReady(), data: partnerData });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});
