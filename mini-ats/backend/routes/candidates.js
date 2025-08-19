import { Router } from 'express';
import Candidate from '../models/Candidate.js';

const router = Router();

// Get all
router.get('/', async (req, res, next) => {
  try {
    const { q, role, status, minExp, maxExp } = req.query;
    const where = {};
    if (role) where.role = role;
    if (status) where.status = status;
    if (minExp) where.yearsOfExperience = { ...where.yearsOfExperience, $gte: Number(minExp) };
    if (maxExp) where.yearsOfExperience = { ...where.yearsOfExperience, $lte: Number(maxExp) };
    if (q) where.name = { $regex: q, $options: 'i' };
    const items = await Candidate.find(where).sort({ createdAt: -1 });
    res.json(items);
  } catch (e) { next(e); }
});

// Create
router.post('/', async (req, res, next) => {
  try {
    const created = await Candidate.create(req.body);
    res.status(201).json(created);
  } catch (e) { next(e); }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await Candidate.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (e) { next(e); }
});

// Delete
router.delete('/:id', async (req, res, next) => {
  try {
    await Candidate.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (e) { next(e); }
});

// Reorder / move stage
router.post('/move', async (req, res, next) => {
  try {
    const { id, toStatus } = req.body;
    const allowed = ['Applied','Interview','Offer','Rejected'];
    if (!allowed.includes(toStatus)) return res.status(400).json({ message: 'Invalid status' });
    const updated = await Candidate.findByIdAndUpdate(id, { status: toStatus }, { new: true });
    res.json(updated);
  } catch (e) { next(e); }
});

export default router;
