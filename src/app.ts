import express from "express";
import api from "@/routes/index";
import dotenv from "dotenv";
import helmet from "helmet";

dotenv.config();

const createApp = () => {
    const app = express();
    
    app.use(helmet());
    app.disable('x-powered-by');
    
    app.use(express.json());
    
    app.use('/v1', api);
    
    
    return app;
};

export { createApp };
export default createApp();
