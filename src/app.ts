import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { buildDependencies } from './config/dependencies';
import { errorHandler } from './interfaces/shared/http/middleware/error-handler';
import { logger } from './contexts/shared/infrastructure/logging/logger';

export async function buildApp() {
  const app = Fastify({
    logger: logger,
  });

  // Security middlewares
  await app.register(helmet, {
    global: true,
    hidePoweredBy: true,
  });

  await app.register(cors, {
    origin: process.env.CORS_ORIGIN || false,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  await app.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute',
  });

  // Error handler
  app.setErrorHandler(errorHandler);

  // Add hooks for request logging
  app.addHook('onRequest', async (request) => {
    request.log.info('Request received: %s %s', request.method, request.url);
  });

  app.addHook('onResponse', async (request, reply) => {
    request.log.info(
      'Response sent: %s %s - Status %d - %dms',
      request.method,
      request.url,
      reply.statusCode,
      reply.getResponseTime(),
    );
  });

  app.addHook('onError', async (request, reply, error) => {
    request.log.error(
      {
        err: error,
        req: request,
        res: reply,
      },
      'request error',
    );
  });

  const deps = buildDependencies();

  deps.trackingRoutes.register(app);

  app.get('/health', async () => ({ status: 'ok' }));

  return app;
}
