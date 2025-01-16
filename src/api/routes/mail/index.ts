import { Router } from "express";

const router = Router();

router.get("/",(req,res) => {
    res.send("oe ca marche")
})

export default router
