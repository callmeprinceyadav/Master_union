import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { Server as IOServer } from 'socket.io';
import authRoutes from './routes/auth.routes.js';
import leadRoutes from './routes/leads.routes.js';
import activityRoutes from './routes/activities.routes.js';
import webhookRoutes from './routes/webhook.routes.js';
import { prisma } from './utils/prisma.js';

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.WEB_URL?.split(',') || '*', credentials: true }));
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

const server = http.createServer(app);
const io = new IOServer(server, { cors: { origin: '*'} });

// Socket.io basic setup
io.on('connection', (socket) => {
  console.log('🔌 socket connected', socket.id);
  socket.on('disconnect', () => console.log('socket disconnected', socket.id));
});

// attach for routes to use
app.set('io', io);

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/leads', leadRoutes);
app.use('/api/v1/activities', activityRoutes);
app.use('/api/v1/webhooks', webhookRoutes);

app.get('/health', async (_, res) => {
  const time = await prisma.$queryRaw`SELECT NOW()`;
  res.json({ ok: true, time });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => console.log(`🚀 Server on :${PORT}`));
