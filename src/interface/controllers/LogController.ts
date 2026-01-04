import { Context } from 'hono';
import { SaveLogUseCase } from '../../usecase/SaveLogUseCase';

export class LogController {
    constructor(private saveLogUseCase: SaveLogUseCase) { }

    async handle(c: Context) {
        try {
            const body = await c.req.json();
            const { title, data } = body;

            if (!title || !data) {
                return c.json({ error: 'Missing title or data' }, 400);
            }

            const fileName = await this.saveLogUseCase.execute(title, data);

            // We can access logger from Context if we attached it, or just return generic success.
            // Infrastructure concern (logging) can be handled by middleware or injected logger.

            return c.json({ success: true, fileName });
        } catch (error) {
            console.error(error); // Basic logging fallback
            return c.json({ error: 'Internal Server Error' }, 500);
        }
    }
}
