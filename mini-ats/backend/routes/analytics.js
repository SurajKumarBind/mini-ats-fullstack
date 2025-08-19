import { Router } from 'express';
import Candidate from '../models/Candidate.js';

const router = Router();

router.get('/stats', async (req, res, next) => {
  try {
    const byStatusAgg = await Candidate.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const byRoleAgg = await Candidate.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    const avgExpAgg = await Candidate.aggregate([
      { $group: { _id: null, avgExp: { $avg: '$yearsOfExperience' } } }
    ]);
    const byStatus = Object.fromEntries(byStatusAgg.map(x => [x._id, x.count]));
    const byRole = byRoleAgg.map(x => ({ role: x._id, count: x.count }));
    const avgExperience = avgExpAgg[0]?.avgExp || 0;
    res.json({ byStatus, byRole, avgExperience });
  } catch (e) { next(e); }
});

export default router;
