import express, { Request, Response } from "express"
import api from "./api/routes/index"
import dotenv from "dotenv"
import helmet from "helmet"
import { ERROR_MESSAGES } from "@/constants/error-message"
dotenv.config()

const port = 3001

const app = express()
app.use(helmet()); // Add middleware
app.disable('x-powered-by'); // Disable X-Powered-By (sonarqube security)
app.use(express.json())
app.use('/V1', api)

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({ message: "Platine API works !" })
})
app.all("*", (req, res) => {
    res.status(404).json({ error: ERROR_MESSAGES.API.ERROR_404 })
});

const server = app.listen(port, () => {
    if (process.env.CURRENT_MODE === 'development') {
        console.info(`   >> Using port: [${port}] | http://localhost:${port} `)
    } else {
        console.info(`   >> Using port: [${port}]`)
    }
})

export default server