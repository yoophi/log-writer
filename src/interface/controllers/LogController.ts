import { Context } from 'hono';
import { createRoute } from '@hono/zod-openapi';
import { SaveLogUseCase } from '../../usecase/SaveLogUseCase';
import { LogRequestSchema, LogResponseSchema, ErrorResponseSchema } from '../schemas/LogSchema';

export const postLogRoute = createRoute({
    method: 'post',
    path: '/log',
    request: {
        body: {
            content: {
                'application/json': {
                    schema: LogRequestSchema,
                },
            },
            required: true,
        },
    },
    responses: {
        200: {
            content: {
                'application/json': {
                    schema: LogResponseSchema,
                },
            },
            description: 'Log saved successfully',
        },
        400: {
            content: {
                'application/json': {
                    schema: ErrorResponseSchema,
                },
            },
            description: 'Invalid input',
        },
        500: {
            content: {
                'application/json': {
                    schema: ErrorResponseSchema,
                },
            },
            description: 'Internal Server Error',
        },
    },
});

export class LogController {
    constructor(private saveLogUseCase: SaveLogUseCase) { }

    async handle(c: Context) {
        try {
            const body = await c.req.json();
            const { title, data } = body;

            const fileName = await this.saveLogUseCase.execute(title, data);

            return c.json({ success: true, fileName }, 200);
        } catch (error) {
            console.error(error);
            return c.json({ error: 'Internal Server Error' }, 500);
        }
    }
}
