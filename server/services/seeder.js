import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Scheme } from '../models/Scheme.js';
import { Partner } from '../models/Partner.js';
import { INITIAL_SCHEMES } from '../data/schemes.js';
import { INITIAL_PARTNERS } from '../data/partners.js';
import { recordAudit } from './auditService.js';

dotenv.config();

/**
 * Idempotent Database Seeder:
 * - Default (forceReset = false): Only inserts missing official schemes/partners ($setOnInsert)
 *   so existing Admin modifications in MongoDB are preserved across restarts.
 * - Reset (forceReset = true): Restores official SIH26092 catalog cleanly ($set).
 */
export async function seedDatabase({ forceReset = false } = {}) {
  if (mongoose.connection.readyState !== 1) {
    return { seeded: false, reason: 'MongoDB not connected' };
  }

  const existingSchemeCount = await Scheme.countDocuments();
  const existingPartnerCount = await Partner.countDocuments();

  const schemeOps = INITIAL_SCHEMES.map((scheme) => ({
    updateOne: {
      filter: { id: scheme.id },
      update: forceReset ? { $set: scheme } : { $setOnInsert: scheme },
      upsert: true
    }
  }));

  const partnerOps = INITIAL_PARTNERS.map((partner) => ({
    updateOne: {
      filter: { id: partner.id },
      update: forceReset ? { $set: partner } : { $setOnInsert: partner },
      upsert: true
    }
  }));

  const schemeRes = schemeOps.length > 0 ? await Scheme.bulkWrite(schemeOps) : { upsertedCount: 0, modifiedCount: 0 };
  const partnerRes = partnerOps.length > 0 ? await Partner.bulkWrite(partnerOps) : { upsertedCount: 0, modifiedCount: 0 };

  const insertedSchemes = schemeRes.upsertedCount || 0;
  const insertedPartners = partnerRes.upsertedCount || 0;

  if (forceReset || insertedSchemes > 0 || insertedPartners > 0 || (existingSchemeCount === 0 && existingPartnerCount === 0)) {
    await recordAudit({
      action: 'DATABASE_SEED',
      actor: forceReset ? 'Admin Reset' : 'System Seeder',
      entityType: 'system',
      count: INITIAL_SCHEMES.length + INITIAL_PARTNERS.length,
      summary: forceReset
        ? `Restored verified catalog (${INITIAL_SCHEMES.length} schemes, ${INITIAL_PARTNERS.length} partners)`
        : `Synchronized MongoDB catalog (+${insertedSchemes} schemes, +${insertedPartners} partners)`
    });
  }

  return {
    seeded: true,
    insertedSchemes,
    insertedPartners,
    totalSchemes: await Scheme.countDocuments(),
    totalPartners: await Partner.countDocuments()
  };
}

// Allow direct execution via `npm run seed`
const isDirectRun = process.argv[1] && process.argv[1].endsWith('seeder.js');
if (isDirectRun) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/udyamsathi';
  mongoose.connect(uri)
    .then(async () => {
      const result = await seedDatabase({ forceReset: process.argv.includes('--reset') });
      console.log('Seed completed:', result);
      await mongoose.disconnect();
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed failed:', err.message);
      process.exit(1);
    });
}
