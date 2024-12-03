import express from "express"
import api from "./api/routes/index"
import dotenv from "dotenv"
import helmet from "helmet"
import { ERROR_MESSAGES } from "@/constants/error-message"
dotenv.config()

const port = 3001

const app = express()

app.use(helmet()); // Ajout de middleware de sécurité
app.disable('x-powered-by'); // Désactiver l'en-tête X-Powered-By (sonarqube security)
app.use(express.json())
app.use('/V1', api)

app.all("*", (req, res) => {
    res.status(404).json({error: ERROR_MESSAGES.API.ERROR_404})
});

const server = app.listen(port, () => {
    if (process.env.CURRENT_MODE === 'development') {
        console.info(`   >> Using port: [${port}] | http://localhost:${port} `)
    } else {
        console.info(`   >> Using port: [${port}]`)
    }
})

export default server