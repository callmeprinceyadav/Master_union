import { Router } from 'express';
import { prisma } from '../utils/prisma.js';

const router = Router();

router.post('/notify', async (req, res) => {
  const { url, event, secret } = req.body;
  const sub = await prisma.webhookSubscription.create({ data: { url, event, secret } });
  res.status(201).json(sub);
});

export default router;
