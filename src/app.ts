import express from "express"
import api from "./api/routes/index"
import dotenv from "dotenv"
import helmet from "helmet"
import cors from "cors"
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
const app = express();
app.use(cors());

app.use(helmet()); // Ajout de middleware de sécurité
app.disable("x-powered-by"); // Désactiver l'en-tête X-Powered-By (sonarqube security)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/V1", api);

const router = express.Router();
router.get("/", async (req, res) => {
    res.status(200).json({ message: "Platine api works !" });
});

app.use("/", router);

app.post("/auth/register", async (req, res) => {

});

app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

const server = app.listen(port, () => {
    if (process.env.CURRENT_MODE === "development") {
        console.info(`   >> Using port: [${port}] | http://localhost:${port} `);
    } else {
        console.info(`   >> Using port: [${port}]`);
    }
});

export default server;
