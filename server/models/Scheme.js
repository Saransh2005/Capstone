import mongoose from 'mongoose';

const RuleSchema = new mongoose.Schema({
  field: { type: String, required: true },
  operator: { type: String, required: true },
  value: { type: mongoose.Schema.Types.Mixed, required: true },
  ruleDescription: { type: String, required: true },
  guidelineQuote: { type: String, required: true }
}, { _id: false });

const DocumentSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  detail: { type: String, required: true },
  where_to_get: { type: String, required: true }
}, { _id: false });

const SchemeSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, trim: true },
  name: { type: String, required: true, trim: true },
  name_hi: { type: String, trim: true },
  agency: { type: String, required: true, trim: true },
  target_group: { type: String, required: true },
  geography: { type: String, default: "National" },
  applicableStates: [{ type: String }],
  benefit_type: {
    type: String,
    enum: ['loan', 'subsidy', 'training', 'guarantee', 'market'],
    required: true
  },
  benefits_summary: { type: String, required: true },
  max_amount: { type: Number },
  subsidy_percentage: { type: String },
  collateral_required: { type: Boolean, default: false },
  rules: [RuleSchema],
  required_documents: [DocumentSchema],
  application_steps: [{ type: String }],
  official_url: { type: String, required: true },
  source_guideline: { type: String, required: true },
  source_date: { type: String },
  last_verified_date: { type: String },
  reviewer: { type: String },
  uncertainties: { type: String },
  is_published: { type: Boolean, default: true }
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

// Production query indexes
SchemeSchema.index({ is_published: 1, benefit_type: 1 });
SchemeSchema.index({ applicableStates: 1 });
SchemeSchema.index({ name: 'text', agency: 'text', target_group: 'text' });

export const Scheme = mongoose.model('Scheme', SchemeSchema);
