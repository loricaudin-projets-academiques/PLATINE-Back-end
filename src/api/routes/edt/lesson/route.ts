import { LessonController } from "@/api/controller/Edt/lesson.controller";
import { Router } from "express";

export const createLessonRouter = (controller: LessonController) => {
    const router = Router()
    
    router.post("/fromedt", controller.GestFromEDT)
    router.get("/comment", controller.GetComment)

    return router
}