import express from "express";
import edtRoute from "./Edt/route"

const router = express.Router();

router.get("/", async (req, res) => {
    res.status(200).json({message: "Platine api works !"})
}) 

router.use("edt", edtRoute)

export default router;
