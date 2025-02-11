import { Router } from "express";
import { AbsenceController } from "@/api/controller/abs/absence.controller";


export const createAbsenceRouter = (absenceController: AbsenceController) => {
    const router = Router();
    router.post("/add", absenceController.addAbsence)
    router.get("/", absenceController.getAll)
    router.get('/:id',absenceController.getById)
    router.get('/remove/:id',absenceController.deleteAbsence)
    router.get('/date/lesson', absenceController.getLesson)
    router.get("/justificatif", absenceController.getJustificatif)
    router.post("/justificatif/add", absenceController.addJustificatif)
    return router;
}