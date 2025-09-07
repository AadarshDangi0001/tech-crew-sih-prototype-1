import express from 'express';
import Joi from 'joi';
import { authRequired } from '../middleware/auth.js';
import { Report } from '../models/Report.js';
import { autoAssignDepartment } from '../services/routingEngine.js';

const router = express.Router();

const createSchema = Joi.object({
  category: Joi.string().valid('road', 'sanitation', 'streetlight', 'water', 'other').required(),
  description: Joi.string().min(5).max(1000).required(),
  lat: Joi.number().min(-90).max(90).required(),
  lng: Joi.number().min(-180).max(180).required(),
  address: Joi.string().allow('', null),
  imageUrl: Joi.string().uri().optional()
});

router.post('/', authRequired, async (req, res) => {
  const { error, value } = createSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const department = autoAssignDepartment(value.category);
  const report = new Report({
    citizen: req.user._id,
    category: value.category,
    description: value.description,
    location: { type: 'Point', coordinates: [value.lng, value.lat] },
    address: value.address,
    imageUrl: value.imageUrl,
    assignedDepartment: department,
    history: [{ by: req.user._id, action: 'created', notes: `Auto route => ${department}` }]
  });
  await report.save();
  res.status(201).json({ report });
});

router.get('/', authRequired, async (req, res) => {
  const { status, category, limit = 50 } = req.query;
  const q = {};
  if (status) q.status = status;
  if (category) q.category = category;
  const reports = await Report.find(q).sort({ createdAt: -1 }).limit(Number(limit));
  res.json({ reports });
});

router.get('/near', authRequired, async (req, res) => {
  const { lat, lng, radius = 1000 } = req.query; // meters
  if (!lat || !lng) return res.status(400).json({ error: 'lat & lng required' });
  const reports = await Report.find({
    location: {
      $near: {
        $geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
        $maxDistance: Number(radius)
      }
    }
  }).limit(100);
  res.json({ reports });
});

router.post('/:id/upvote', authRequired, async (req, res) => {
  const report = await Report.findById(req.params.id);
  if (!report) return res.status(404).json({ error: 'Not found' });
  const uid = req.user._id.toString();
  if (report.upvoters.map(v => v.toString()).includes(uid)) return res.status(400).json({ error: 'Already upvoted' });
  report.upvoters.push(req.user._id);
  report.upvotes = report.upvoters.length;
  await report.save();
  res.json({ report });
});

router.get('/:id', authRequired, async (req, res) => {
  const r = await Report.findById(req.params.id);
  if (!r) return res.status(404).json({ error: 'Not found' });
  res.json({ report: r });
});

export default router;
