import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { LogRepository } from '../../domain/repositories/LogRepository';
import { LogEntry } from '../../domain/entities/LogEntry';
import { config } from '../config/Config';

export class FileLogRepository implements LogRepository {
    async save(entry: LogEntry): Promise<void> {
        const { title, data, datetime } = entry;

        // Ensure datetime is present (it should be from UseCase, but for safety)
        const timestamp = datetime || new Date().toISOString();

        // Reconstruct filename logic to match UseCase expectation or unify it.
        // Ideally, the repository shouldn't care about the filename format unless it IS the ID.
        // Let's rely on the timestamp provided.
        const safeTitle = title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const fileName = `${timestamp} - ${safeTitle}.json`;

        await fs.mkdir(config.dataDir, { recursive: true });

        const filePath = path.join(config.dataDir, fileName);

        const fileContent = {
            title,
            datetime: timestamp,
            data
        };

        await fs.writeFile(filePath, JSON.stringify(fileContent, null, 2));
    }
}
