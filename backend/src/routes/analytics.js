import express from 'express';
import { authRequired, requireRole } from '../middleware/auth.js';
import { Report } from '../models/Report.js';

const router = express.Router();

router.get('/summary', authRequired, requireRole('admin'), async (req, res) => {
  const pipeline = [
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ];
  const statusCounts = await Report.aggregate(pipeline);
  const byCategory = await Report.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } }
  ]);
  res.json({ statusCounts, byCategory });
});

export default router;
