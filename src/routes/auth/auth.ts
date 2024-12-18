import { Request, Response, Router } from "express";


const secretToken = process.env.PLATINE_API_KEY;
const router = Router();

router.get("/initConnection", async (req: Request, res: Response) => {
  
})

export default router
