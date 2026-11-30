import mongoose from 'mongoose';

/**
 * DPDP-Compliant Zero-PII Aggregate Evaluation Telemetry
 * Stores non-identifying aggregate profile stats only (no Aadhaar, name, phone, or exact income).
 */
const EvaluationTelemetrySchema = new mongoose.Schema({
  state: { type: String, default: 'All India' },
  sector: { type: String, default: 'unknown' },
  social_category: { type: String, default: 'unknown' },
  business_stage: { type: String, default: 'unknown' },
  eligibleCount: { type: Number, default: 0 },
  partialCount: { type: Number, default: 0 },
  totalEvaluated: { type: Number, default: 0 }
}, {
  timestamps: true,
  toJSON: {
    transform: (_doc, ret) => {
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  }
});

EvaluationTelemetrySchema.index({ createdAt: -1 });
EvaluationTelemetrySchema.index({ state: 1 });

export const EvaluationTelemetry = mongoose.model('EvaluationTelemetry', EvaluationTelemetrySchema);
