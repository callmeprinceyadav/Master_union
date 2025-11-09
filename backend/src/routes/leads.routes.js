import { Router } from 'express';
import { prisma } from '../utils/prisma.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  const leads = await prisma.lead.findMany({ include: { owner: true } });
  res.json(leads);
});

router.post('/', requireAuth, async (req, res) => {
  const lead = await prisma.lead.create({ data: { ...req.body, ownerId: req.user.id } });
  // create notification via socket
  req.app.get('io').emit('notification', { message: `Lead ${lead.name} created` });
  res.status(201).json(lead);
});

router.put('/:id', requireAuth, async (req, res) => {
  const before = await prisma.lead.findUnique({ where: { id: req.params.id } });
  const lead = await prisma.lead.update({ where: { id: req.params.id }, data: req.body });
  // history
  await prisma.leadHistory.create({
    data: {
      leadId: lead.id,
      field: 'status',
      oldValue: before?.status || null,
      newValue: lead.status,
      changedBy: req.user.id
    }
  });
  req.app.get('io').emit('notification', { message: `Lead ${lead.name} updated` });
  res.json(lead);
});

router.delete('/:id', requireAuth, requireRole('ADMIN', 'MANAGER'), async (req, res) => {
  await prisma.lead.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

export default router;
