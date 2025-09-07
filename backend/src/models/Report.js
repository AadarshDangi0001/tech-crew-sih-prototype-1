import mongoose from 'mongoose';

const GeoPointSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['Point'], required: true, default: 'Point' },
    coordinates: { type: [Number], required: true, index: '2dsphere' } // [lng, lat]
  },
  { _id: false }
);

const ReportSchema = new mongoose.Schema(
  {
    citizen: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    category: { type: String, enum: ['road', 'sanitation', 'streetlight', 'water', 'other'], required: true, index: true },
    status: { type: String, enum: ['submitted', 'in_review', 'assigned', 'in_progress', 'resolved'], default: 'submitted', index: true },
    description: { type: String, required: true, maxlength: 1000 },
    imageUrl: { type: String },
    imageMeta: {
      width: Number,
      height: Number,
      sizeKB: Number,
      format: String
    },
    location: { type: GeoPointSchema, required: true },
    address: { type: String },
    upvotes: { type: Number, default: 0 },
    upvoters: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    history: [
      {
        at: { type: Date, default: Date.now },
        by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        action: String,
        notes: String
      }
    ],
    assignedDepartment: { type: String },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    resolution: {
      summary: String,
      resolvedAt: Date
    }
  },
  { timestamps: true }
);

ReportSchema.index({ category: 1, status: 1 });
ReportSchema.index({ 'location.coordinates': '2dsphere' });
ReportSchema.index({ createdAt: -1 });

export const Report = mongoose.model('Report', ReportSchema);
