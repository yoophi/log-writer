import { z } from '@hono/zod-openapi';

export const LogRequestSchema = z.object({
    title: z.string().min(1).openapi({
        example: 'my-log-title',
        description: 'The title of the log entry'
    }),
    data: z.record(z.string(), z.any()).openapi({
        example: { key: 'value', details: 'example' },
        description: 'The JSON data to save'
    })
}).openapi('LogRequest');

export const LogResponseSchema = z.object({
    success: z.boolean().openapi({ example: true }),
    fileName: z.string().openapi({ example: '2026-01-04 12:00:00 - my_log_title.json' })
}).openapi('LogResponse');

export const ErrorResponseSchema = z.object({
    error: z.string().openapi({ example: 'Internal Server Error' })
}).openapi('ErrorResponse');
