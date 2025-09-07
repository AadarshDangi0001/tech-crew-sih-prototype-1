import express from 'express';
import Joi from 'joi';
import { authRequired, requireRole } from '../middleware/auth.js';
import { Report } from '../models/Report.js';

const router = express.Router();

const assignSchema = Joi.object({
  assignedDepartment: Joi.string().required(),
  assignedTo: Joi.string().optional()
});

router.post('/:id/assign', authRequired, requireRole('admin'), async (req, res) => {
  const { error, value } = assignSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const report = await Report.findById(req.params.id);
  if (!report) return res.status(404).json({ error: 'Not found' });
  report.assignedDepartment = value.assignedDepartment;
  report.assignedTo = value.assignedTo;
  report.status = 'assigned';
  report.history.push({ by: req.user._id, action: 'assigned', notes: `Dept: ${value.assignedDepartment}` });
  await report.save();
  res.json({ report });
});

const statusSchema = Joi.object({ status: Joi.string().valid('in_review', 'in_progress', 'resolved').required(), notes: Joi.string().allow('', null) });

router.post('/:id/status', authRequired, requireRole('admin'), async (req, res) => {
  const { error, value } = statusSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const report = await Report.findById(req.params.id);
  if (!report) return res.status(404).json({ error: 'Not found' });
  report.status = value.status;
  report.history.push({ by: req.user._id, action: `status:${value.status}`, notes: value.notes });
  if (value.status === 'resolved') {
    report.resolution = { summary: value.notes || 'Resolved', resolvedAt: new Date() };
  }
  await report.save();
  res.json({ report });
});

export default router;
