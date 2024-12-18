import { Router } from "express";

import {listUsers} from "../../controller/user/user.controller";

const router = Router();

router.get("/list", listUsers);

export default router;