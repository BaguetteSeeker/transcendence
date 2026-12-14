import { Router } from 'express';
import { asyncHandler } from '../http';
import { prisma } from '../prisma';

export const healthRouter = Router();

/** GET /api/health - backend and database status */
healthRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    let database = 'ok';
    try {
      await prisma.$queryRaw`SELECT 1`;
    } catch {
      database = 'down';
    }
    res.json({ status: 'ok', database, time: new Date().toISOString() });
  }),
);
