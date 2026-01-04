import { LogEntry } from '../entities/LogEntry';

export interface LogRepository {
    save(entry: LogEntry): Promise<void>;
}
