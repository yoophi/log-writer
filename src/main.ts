import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { pino } from 'pino';
import { pinoHttp } from 'pino-http';
import { config } from './infrastructure/config/Config';
import { FileLogRepository } from './infrastructure/repositories/FileLogRepository';
import { SaveLogUseCase } from './usecase/SaveLogUseCase';
import { LogController } from './interface/controllers/LogController';

// Infrastructure Setup
const app = new Hono();
const logger = pino();
const httpLogger = pinoHttp({ logger });

// Middleware for Logging
app.use('*', async (c, next) => {
    const startTime = Date.now();
    logger.info({
        method: c.req.method,
        url: c.req.url,
        headers: c.req.header(),
    }, 'Incoming request');

    await next();

    logger.info({
        method: c.req.method,
        url: c.req.url,
        status: c.res.status,
        responseTime: Date.now() - startTime
    }, 'Request completed');
});

// Dependency Injection Composition Root
const logRepository = new FileLogRepository();
const saveLogUseCase = new SaveLogUseCase(logRepository);
const logController = new LogController(saveLogUseCase);

// Routes
app.post('/log', (c) => logController.handle(c));

// Server Start
console.log(`Server is running on http://localhost:${config.port}`);

serve({
    fetch: app.fetch,
    port: config.port
});
