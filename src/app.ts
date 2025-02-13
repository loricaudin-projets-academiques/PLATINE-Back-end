import express from "express";
import api from "@/routes/index";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors"
import cookieParser from "cookie-parser";

dotenv.config();

const createApp = () => {
    const app = express();

    app.use(cors({
        origin: "http://localhost:3000",
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    }))
    app.use(helmet());
    app.use(cookieParser());
    app.disable('x-powered-by');


    app.use(express.json({ limit: "50mb" }));
    app.use(express.urlencoded({ limit: "50mb" }));

    app.use('/v1', api);
    return app;
};

export { createApp };
export default createApp();
