import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const config = {
    port: parseInt(process.env.PORT || '3000', 10),
    host: process.env.HOST || 'localhost',
    dataDir: process.env.DATA_DIR || path.join(process.cwd(), 'data')
};
