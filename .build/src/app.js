"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const index_1 = __importDefault(require("./api/routes/index"));
const dotenv_1 = __importDefault(require("dotenv"));
const helmet_1 = __importDefault(require("helmet"));
dotenv_1.default.config();
const port = 3001;
const app = (0, express_1.default)();
app.use((0, helmet_1.default)()); // Ajout de middleware de sécurité
app.disable("x-powered-by"); // Désactiver l'en-tête X-Powered-By (sonarqube security)
app.use(express_1.default.json());
app.use("/V1", index_1.default);
const router = express_1.default.Router();
router.get("/", async (req, res) => {
    res.status(200).json({ message: "Platine api works !" });
});
app.use("/", router);
const server = app.listen(port, () => {
    if (process.env.CURRENT_MODE === 'development') {
        console.info(`   >> Using port: [${port}] | http://localhost:${port} `);
    }
    else {
        console.info(`   >> Using port: [${port}]`);
    }
});
exports.default = server;
