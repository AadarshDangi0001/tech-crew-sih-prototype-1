import express from 'express';
import Joi from 'joi';
import { User } from '../models/User.js';
import { signJwt } from '../utils/jwt.js';

const router = express.Router();

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(60).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().optional(),
  password: Joi.string().min(6).max(128).required()
});

router.post('/register', async (req, res) => {
  const { error, value } = registerSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const existing = await User.findOne({ email: value.email });
  if (existing) return res.status(409).json({ error: 'Email already registered' });
  const user = new User({ name: value.name, email: value.email, phone: value.phone, passwordHash: 'temp' });
  await user.setPassword(value.password);
  await user.save();
  const token = signJwt({ sub: user._id.toString(), role: user.role });
  res.status(201).json({ token, user: user.toSafeObject() });
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

router.post('/login', async (req, res) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const user = await User.findOne({ email: value.email });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const valid = await user.validatePassword(value.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
  const token = signJwt({ sub: user._id.toString(), role: user.role });
  res.json({ token, user: user.toSafeObject() });
});

export default router;
