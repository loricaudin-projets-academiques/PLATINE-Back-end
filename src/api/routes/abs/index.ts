import { Router } from "express";
import { AbsenceController } from "@/api/controller/abs/absence.controller";


export const createAbsenceRouter = (absenceController: AbsenceController) => {
    const router = Router();
    router.post("/add", absenceController.addAbsence)
    router.post("/add/:id", absenceController.addAbsence)
    router.get("/", absenceController.getAll)
    router.get('/:id/:semester',absenceController.getById)
    router.get('/remove/:id',absenceController.deleteAbsence)
    router.get('/date/lesson', absenceController.getLesson)
    router.get('/date/lesson/:id', absenceController.getLessonAdmin)
    router.get("/justificatif/:id", absenceController.getJustificatif)
    router.post("/justificatif/add", absenceController.addJustificatif)
    router.put("/justificatif/update", absenceController.updateJustificatif)
    return router;
}