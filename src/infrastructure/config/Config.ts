import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const config = {
    port: parseInt(process.env.PORT || '3000', 10),
    dataDir: process.env.DATA_DIR || path.join(process.cwd(), 'data')
};
