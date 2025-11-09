import { Router } from 'express';
import { prisma } from '../utils/prisma.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/:leadId', requireAuth, async (req, res) => {
  const items = await prisma.activity.findMany({
    where: { leadId: req.params.leadId },
    include: { user: true },
    orderBy: { createdAt: 'desc' }
  });
  res.json(items);
});

router.post('/', requireAuth, async (req, res) => {
  const act = await prisma.activity.create({ data: { ...req.body, userId: req.user.id } });
  req.app.get('io').emit('activity', act);
  res.status(201).json(act);
});

export default router;
