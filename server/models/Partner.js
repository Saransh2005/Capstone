import mongoose from 'mongoose';

const PartnerSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, trim: true },
  name: { type: String, required: true, trim: true },
  type: { type: String, required: true, trim: true },
  state: { type: String, required: true, trim: true },
  district: { type: String, required: true, trim: true },
  pincode: { type: String, required: true, trim: true },
  address: { type: String, required: true },
  lat: { type: Number },
  lng: { type: Number },
  phone: { type: String },
  email: { type: String },
  website: { type: String },
  schemes_handled: [{ type: String }],
  verified_date: { type: String },
  source: { type: String }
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

// Compound indexes for regional partner lookups
PartnerSchema.index({ state: 1, district: 1, type: 1 });
PartnerSchema.index({ schemes_handled: 1 });

export const Partner = mongoose.model('Partner', PartnerSchema);
