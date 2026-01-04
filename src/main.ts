import { serve } from '@hono/node-server';
import { OpenAPIHono } from '@hono/zod-openapi';
import { swaggerUI } from '@hono/swagger-ui';
import { pino } from 'pino';
import { config } from './infrastructure/config/Config';
import { FileLogRepository } from './infrastructure/repositories/FileLogRepository';
import { SaveLogUseCase } from './usecase/SaveLogUseCase';
import { LogController, postLogRoute } from './interface/controllers/LogController';

// Infrastructure Setup
const app = new OpenAPIHono();
const logger = pino();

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
app.openapi(postLogRoute, (c) => logController.handle(c));

// Swagger UI
app.doc('/doc', {
    openapi: '3.0.0',
    info: {
        version: '1.0.0',
        title: 'Log Writer API',
    },
});

app.get('/ui', swaggerUI({ url: '/doc' }));

// Server Start
console.log(`Server is running on http://${config.host}:${config.port}`);
console.log(`Swagger UI is available at http://${config.host}:${config.port}/ui`);

serve({
    fetch: app.fetch,
    port: config.port,
    hostname: config.host
});
