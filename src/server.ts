if(process.env.CURRENT_MODE === "production"){
    require('module-alias/register');
    require('dotenv').config()
}
import app from './app';
import { Server } from 'http';
import logger from './utils/logger';

const port = process.env.PORT || 3001;
let server: Server | null = null;

if (process.env.NODE_ENV !== 'test') {
    server = app.listen(port);

    server.on('error', (error: Error) => {
        logger.error('Server error:', error);
        process.exit(1);
    });

    server.on('listening', () => {
        if (process.env.CURRENT_MODE === 'development') {
            logger.info(`   >> Using port: [${port}] | http://localhost:${port} `);
        } else {
            logger.info(`   >> Using port: [${port}]`);
        }
    });
}

export const closeServer = async (): Promise<void> => {
    if (!server) return;

    return new Promise((resolve, reject) => {
        server?.close((err) => {
            if (err) {
                reject(err);
                return;
            }
            server = null;
            resolve();
        });
    });
};

export { server };
export default app;
