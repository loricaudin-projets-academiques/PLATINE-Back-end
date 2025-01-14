import { ProfRessourcesController } from "@/api/controller/ress/ressController";
import profRessourcesService from "@/api/services/ress/profRessources.service";
import { Router } from "express";

const router = Router();
const profRessourcesController = new ProfRessourcesController(profRessourcesService)

router.get("/", profRessourcesController.getAll)
router.get("/:id",profRessourcesController.getById)

export default router
