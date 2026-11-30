import mongoose from 'mongoose';

/**
 * Persistent Enterprise Audit Trail (Zero-PII)
 * Logs all administrative mutations, seeding, and Excel bulk syncs.
 */
const AuditLogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true,
    enum: [
      'DATABASE_SEED',
      'SCHEME_UPSERT',
      'SCHEME_DELETE',
      'SCHEME_BULK_IMPORT',
      'PARTNER_UPSERT',
      'PARTNER_BULK_IMPORT',
      'ADMIN_LOGIN'
    ]
  },
  actor: { type: String, default: 'Admin Officer' },
  entityType: { type: String, enum: ['scheme', 'partner', 'system', 'auth'], required: true },
  entityId: { type: String },
  count: { type: Number, default: 1 },
  summary: { type: String, required: true },
  storageMode: { type: String, enum: ['mongodb', 'fallback'], default: 'mongodb' }
}, {
  timestamps: true,
  toJSON: {
    transform: (_doc, ret) => {
      ret.id = ret._id?.toString();
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  }
});

AuditLogSchema.index({ createdAt: -1 });

export const AuditLog = mongoose.model('AuditLog', AuditLogSchema);
