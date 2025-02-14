import { ProfRessourcesController } from "@/api/controller/ress/ressController";
import { ProfRessourcesService } from "@/api/services/ress/profRessources.service";
import { Router } from "express";

const router = Router();

const profRessourcesService = new ProfRessourcesService()
const profRessourcesController = new ProfRessourcesController( profRessourcesService)

router.get("/", profRessourcesController.getAll)
router.get("/:id",profRessourcesController.getById)
router.post("/", profRessourcesController.createRessource)

export default router
