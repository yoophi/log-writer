import { LogRepository } from '../domain/repositories/LogRepository';
import { LogEntry } from '../domain/entities/LogEntry';
import { format } from 'date-fns';

export class SaveLogUseCase {
    constructor(private logRepository: LogRepository) { }

    async execute(title: string, data: any): Promise<string> {
        const timestamp = format(new Date(), 'yyyy-MM-dd HH:mm:ss');

        // Sanitize title for filename usage - this logic could arguably be in the repository if it's purely for storage naming,
        // but returning the filename is part of the response, so maybe it belongs here or the repository should return it.
        // The requirement is to save a file named with timestamp and title.
        // The content also needs the timestamp.

        const entry: LogEntry = {
            title,
            data,
            datetime: timestamp
        };

        // We can just pass the entry to the repository. The repository implementation will handle file naming based on the entry's properties if needed,
        // or we can determine the "key" (filename) here. 
        // Given the simple file-based nature, let's let the repository handle the file I/O details, 
        // but the use case orchestrates the data preparation.

        await this.logRepository.save(entry);

        // Reconstruct filename locally to return it, assuming repository uses the standard naming convention.
        // Ideally repository should return the saved identifier.
        // For now, let's duplicate the naming logic or move it to a shared utility if complex. 
        // It's simple enough:
        const safeTitle = title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const fileName = `${timestamp} - ${safeTitle}.json`;
        return fileName;
    }
}
