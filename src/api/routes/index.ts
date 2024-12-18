import express from "express";
import edtRoute from "./Edt/route"
import stagAlt from "./stage-alternance/index"
import userRoute from "./user/route"
import { authorizationMiddleware } from "@/api/middlewares/authorization.middleware";

const router = express.Router();

router.use(authorizationMiddleware)

router.get("/", async (req, res) => {
    res.status(200).json({message: "Platine api works !"})
}) 

router.use("edt", edtRoute)
router.use("stag-alt", stagAlt)
router.use("/user", userRoute);

export default router;
