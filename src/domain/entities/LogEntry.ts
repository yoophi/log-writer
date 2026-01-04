export interface LogEntry {
    title: string;
    data: any;
    datetime?: string; // Optional because it might be set by the system
}
