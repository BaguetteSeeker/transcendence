import express from 'express';
import { errorHandler, notFound } from './http';
import { prisma } from './prisma';
import { healthRouter } from './routes/health';
import { productsRouter } from './routes/products';
import { usersRouter } from './routes/users';

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));

// Every route lives under /api (nginx forwards /api/ to this server)
const api = express.Router();
api.use('/health', healthRouter);
api.use('/products', productsRouter);
api.use('/users', usersRouter);
api.use((_req, _res, next) => next(notFound('Route not found')));
app.use('/api', api);

app.use(errorHandler);

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Backend listening on port ${port}`);
});

// Clean stop on `docker compose down`
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    server.close(() => {
      prisma.$disconnect().finally(() => process.exit(0));
    });
  });
}
